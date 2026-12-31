import React from "react";
import LegalLayout from "./LegalLayout";

const COMPANY_NAME = "Synergic Softek Solutions Pvt. Ltd.";
const SUPPORT_EMAIL = "info@synergicsoftek.in";
const WEBSITE = "admin.bill365.app";

const contactText = SUPPORT_EMAIL
  ? `email ${SUPPORT_EMAIL}`
  : "contact your Estimate administrator or the support contact who provided your account";

const sections = [
  {
    heading: "Who this policy covers",
    paragraphs: [
      ...(COMPANY_NAME
        ? [`Estimate is provided by ${COMPANY_NAME} ("we", "us").`]
        : []),
      // `This policy applies to the Estimate mobile app and the website ${WEBSITE}.`,
      "Estimate is used by businesses to manage estimates, bills, stock, customers, outlets and staff. This policy covers the people who sign in to Estimate and the customers whose details a business records in it.",
      "The business that uses Estimate decides which customer and staff details it enters and why. We process those details to provide the service to that business.",
    ],
  },
  {
    heading: "Information we collect",
    points: [
      "Account details: name, user ID, password, phone number, email address, user type, assigned outlet and device ID.",
      "Business details: company and outlet names, addresses, locations, contact persons, phone numbers and email addresses.",
      "Customer details: name, phone number, email address, gender, date of birth, billing and delivery addresses, and preferred payment mode.",
      "Transaction details: estimates, bills, items, prices, discounts, GST, payment modes, dues, refunds and cancellations.",
      "Staff activity: sales by user, and any coins, quests, streaks, working days and leaderboard positions the business sets up.",
      "Report activity: which report was requested, by whom, when, and the filters used, where report logging is turned on.",
      "Precise location: the location of a customer, captured in the mobile app and saved as coordinates and an address.",
      "Notification token: an identifier for your device, used to send notifications to the mobile app.",
    ],
  },
  {
    heading: "Mobile app permissions",
    paragraphs: [
      "The mobile app asks for these permissions. You can turn them off in your device settings, but the related feature may then stop working.",
    ],
    points: [
      "Location: to capture a customer's location and check your distance from it.",
      "Camera: to scan barcodes only.",
      "Bluetooth: to connect to a printer.",
      "Notifications: to send account messages, such as a remote logout.",
    ],
  },
  {
    heading: "Payments",
    paragraphs: [
      "Estimate displays products and keeps business records. It has no payment gateway, and no payment can be made through the app. We do not collect card numbers, bank account details, UPI IDs or PINs.",
      "A bill may show a payment mode, such as cash or UPI. This is only a label entered by the business to record how a customer paid outside the app.",
    ],
  },
  {
    heading: "How we use information",
    points: [
      "To sign users in and show them the features that match their role.",
      "To create, search, print and cancel estimates and bills.",
      "To record customer locations and check distance from them.",
      "To send account and security notifications.",
      "To manage stock, items, customers, outlets and users.",
      "To produce sales, GST, payment, due and staff performance reports.",
      "To support users, fix problems and protect the service from misuse.",
      "To meet legal, tax and accounting requirements.",
    ],
  },
  {
    heading: "Information stored on your device",
    paragraphs: [
      "Estimate uses local storage on your device to keep you signed in and remember settings. It holds your user ID, user type, company and outlet details, contact details and display or stock preferences. It is cleared when you log out. On a shared device, always log out when you finish.",
    ],
  },
  {
    heading: "When information is shared",
    paragraphs: ["Information in Estimate may be shared with:"],
    points: [
      "Authorised users of the same business, according to their role.",
      "Hosting providers that store Estimate data.",
      "OpenStreetMap (Nominatim), which receives location coordinates to find the matching address.",
      "Google Firebase, which uses the notification token to deliver notifications.",
      "Google Sheets. Where report logging is turned on, report activity is stored in Google Sheets.",
      "Government authorities, courts or regulators, where the law requires it.",
      "A new owner, if the service or the business that operates it is transferred.",
    ],
  },
  {
    heading: "No selling or advertising",
    paragraphs: [
      "We do not sell personal information or use it for advertising.",
    ],
  },
  {
    heading: "How long information is kept",
    paragraphs: [
      "Information is kept for as long as the business uses Estimate, and afterwards for as long as needed to meet legal, tax and accounting requirements or to resolve disputes.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "Data is sent between Estimate and our servers over HTTPS. Access to Estimate requires a user ID and password, and what a user can see depends on their role. No online system is completely secure, so keep your password private and report any suspected unauthorised access to your administrator straight away.",
    ],
  },
  {
    heading: "Deleting your information",
    paragraphs: [
      `To ask for your account or personal information to be deleted, ${contactText}. Include your name, user ID or phone number, and the business you deal with, so that we can find your records. We may need to confirm your identity first.`,
      "Bills, tax records and other information that the law requires to be kept may be retained after a deletion request.",
    ],
  },
  {
    heading: "Your choices and rights",
    paragraphs: [
      "Depending on the law that applies to you, you may also ask to see or correct your personal information, withdraw consent, or raise a complaint.",
      "If you are a customer of a business that uses Estimate, please send your request to that business. If you are a user, please contact your administrator.",
    ],
  },
  {
    heading: "Children",
    paragraphs: [
      "Estimate is for business users aged 18 and over. It is not intended for children.",
    ],
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy from time to time. The latest version will always be on this page, with its effective date at the top.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      ...(COMPANY_NAME ? [`Estimate is provided by ${COMPANY_NAME}`] : []),
      `For questions about this policy, or to ask for your information to be deleted, ${contactText}.`,
    ],
  },
];

function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Privacy Policy"
      effectiveDate="30 December 2026"
      intro="This policy explains what information Estimate collects, how it is used, who it is shared with, and the choices you have."
      sections={sections}
    />
  );
}

export default PrivacyPolicy;
