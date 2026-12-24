import { PermissionsAndroid, Platform } from "react-native"
import RawThermalPrinter from "react-native-thermal-printer"
import { loginStorage } from "../storage/appStorage"

// react-native-thermal-printer, when no macAddress is given, silently uses the
// FIRST paired Bluetooth device, never settles its promise when a Bluetooth
// permission is missing, and can block forever while connecting. This wrapper
// asks for permissions, resolves the real printer, adds timeouts, tries
// candidates in order and remembers the one that worked.

const LAST_MAC_KEY = "last-printer-mac"
const PRINTER_NAME = /psf|posiflow|print|pos|rpp|mtp|mpt|bt-?\d|thermal|ep\d|sp\d/i
const LIST_TIMEOUT_MS = 5000
const PRINT_TIMEOUT_MS = 12000

type Args = Parameters<typeof RawThermalPrinter.printBluetooth>[0]
type Device = { deviceName: string; macAddress: string }

const withTimeout = <T,>(p: Promise<T>, ms: number, label: string): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(`${label} timed out`)), ms)
    p.then(
      v => { clearTimeout(t); resolve(v) },
      e => { clearTimeout(t); reject(e) },
    )
  })

const ensurePermissions = async () => {
  if (Platform.OS !== "android") return
  if (Platform.Version >= 31) {
    const res = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
      PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
    ])
    if (Object.values(res).some(v => v !== PermissionsAndroid.RESULTS.GRANTED)) {
      throw new Error("Bluetooth permission (Nearby devices) not granted")
    }
  }
}

export const getPairedDevices = async (): Promise<Device[]> => {
  await ensurePermissions()
  return (await withTimeout(RawThermalPrinter.getBluetoothDeviceList(), LIST_TIMEOUT_MS, "Listing paired devices")) || []
}

export const setPreferredPrinter = (mac: string) => loginStorage.set(LAST_MAC_KEY, mac)
export const getPreferredPrinter = () => loginStorage.getString(LAST_MAC_KEY) || ""

const getCandidates = async (): Promise<Device[]> => {
  const devices = await getPairedDevices()
  const last = loginStorage.getString(LAST_MAC_KEY)
  // The printer the user picked on the Printer Connect screen wins; only it is tried.
  const chosen = devices.filter(d => d.macAddress === last)
  if (chosen.length) return chosen
  const score = (d: Device) =>
    d.macAddress === last ? 0 : PRINTER_NAME.test(d.deviceName || "") ? 1 : 2
  const sorted = [...devices].sort((a, b) => score(a) - score(b))
  // Don't try unrelated devices (earphones etc.) if a printer-like one exists:
  // connecting to them can block.
  const likely = sorted.filter(d => score(d) < 2)
  return likely.length ? likely : sorted
}

const printBluetooth = async (args: Args): Promise<void> => {
  if (args.macAddress) {
    await ensurePermissions()
    return withTimeout(RawThermalPrinter.printBluetooth(args), PRINT_TIMEOUT_MS, "Printing")
  }

  const candidates = await getCandidates()
  if (!candidates.length) {
    throw new Error("No paired Bluetooth devices found. Pair the printer in phone Bluetooth settings first.")
  }

  const errors: string[] = []
  for (const d of candidates) {
    try {
      await withTimeout(
        RawThermalPrinter.printBluetooth({ ...args, macAddress: d.macAddress }),
        PRINT_TIMEOUT_MS,
        "Printing",
      )
      return
    } catch (e: any) {
      console.log("Print failed on", d, e)
      errors.push(`${d.deviceName} (${d.macAddress}): ${e?.message || e}`)
    }
  }
  throw new Error(errors.join("\n"))
}

export default { ...RawThermalPrinter, printBluetooth }
