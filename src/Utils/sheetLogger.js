// Sends a row of data to a Google Sheet through a Google Apps Script web app.
// Setup: see docs/google-sheet-setup.md
//
// Set these in .env.local (never commit the secret):
//   REACT_APP_SHEET_URL=https://script.google.com/macros/s/XXXX/exec
//   REACT_APP_SHEET_TOKEN=your-shared-secret

const SHEET_URL = process.env.REACT_APP_SHEET_URL;
const SHEET_TOKEN = process.env.REACT_APP_SHEET_TOKEN;

export function sendToSheet(data) {
  if (!SHEET_URL) return Promise.resolve(false); // not configured -> do nothing

  // text/plain + no-cors avoids a CORS preflight, which Apps Script doesn't answer.
  // The response is opaque, so this is fire-and-forget.
  return fetch(SHEET_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ token: SHEET_TOKEN, ...data }),
  })
    .then(() => true)
    .catch((err) => {
      console.error("Sheet logging failed:", err);
      return false;
    });
}
