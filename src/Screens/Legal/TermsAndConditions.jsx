import React from "react";
import LegalLayout from "./LegalLayout";

const sections = [
  {
    heading: "Accepting these terms",
    paragraphs: [
      "By signing in to or using Estimate, you agree to these terms. If you use Estimate for a business, you confirm that you are allowed to do so on its behalf. If you do not agree, please do not use the service.",
    ],
  },
  {
    heading: "The service",
    paragraphs: [
      "Estimate helps businesses create and manage estimates and bills, items and stock, customers, outlets, users, reports and staff incentive programmes. The features available to you depend on your role and your business's settings.",
    ],
  },
  {
    heading: "Your account",
    points: [
      "Accounts are created and managed by an administrator.",
      "Keep your user ID and password private, and do not share your account.",
      "You are responsible for activity carried out through your account.",
      "Tell your administrator straight away if you suspect unauthorised use.",
      "Administrators should promptly deactivate accounts that are no longer needed.",
    ],
  },
  {
    heading: "Acceptable use",
    paragraphs: ["You must not:"],
    points: [
      "Use Estimate for anything unlawful, false or misleading, including false bills or tax records.",
      "Access data, outlets or accounts you are not authorised to use.",
      "Disrupt, copy, reverse engineer or attempt to bypass the security of the service.",
      "Upload harmful code, or content you have no right to use.",
    ],
  },
  {
    heading: "Your data",
    paragraphs: [
      "Your business keeps ownership of the data it enters. You allow us to store and process that data in order to provide and support the service.",
      "Your business is responsible for having the right to record customer and staff details, and for giving any notice or obtaining any consent the law requires. The Privacy Policy explains how personal information is handled.",
    ],
  },
  {
    heading: "Estimates, bills, taxes and reports",
    paragraphs: [
      "Estimate calculates totals, discounts, GST and reports from the data and settings your business enters. Your business is responsible for checking that prices, tax rates, bills and reports are correct, and for its own tax filings and legal compliance. Estimate does not provide tax, legal or accounting advice.",
    ],
  },
  {
    heading: "Staff incentive features",
    paragraphs: [
      "Coins, quests, streaks and leaderboards are set up by your business. Coins have no cash value in Estimate, and any reward linked to them is a matter between the business and its staff.",
    ],
  },
  {
    heading: "Products and payments",
    paragraphs: [
      "Products shown in Estimate are displayed for information and business record keeping. Estimate is not an online store. It has no payment gateway, and you cannot buy or pay for products through the app.",
      "Any payment between a business and its customer takes place outside Estimate. A payment mode shown on a bill is only a record entered by the business.",
    ],
  },
  {
    heading: "Availability and changes",
    paragraphs: [
      "We aim to keep Estimate available and reliable, but we do not guarantee uninterrupted or error-free service. We may carry out maintenance, or change or remove features.",
    ],
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "The Estimate software, design, name and logo belong to its provider or licensors. These terms give you a limited, non-transferable right to use the service for your business while your account is active.",
    ],
  },
  {
    heading: "Suspension and termination",
    paragraphs: [
      "Access may be suspended or ended if these terms are broken, or if needed to protect the service or its users. Your business may stop using Estimate at any time, subject to its agreement with the provider.",
    ],
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "To the extent the law allows, Estimate is provided \"as is\", and its provider is not liable for indirect losses, or for lost profit, business or data, arising from use of the service. Nothing in these terms limits liability that cannot be limited by law.",
    ],
  },
  {
    heading: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of India, and disputes are subject to the courts of India that have jurisdiction.",
    ],
  },
  {
    heading: "Changes to these terms",
    paragraphs: [
      "We may update these terms from time to time. The latest version will always be on this page, with its effective date at the top. Continuing to use Estimate after a change means you accept the updated terms.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      "For questions about these terms, contact your Estimate administrator or the support contact who provided your account.",
    ],
  },
];

function TermsAndConditions() {
  return (
    <LegalLayout
      title="Terms and Conditions"
      effectiveDate="30 December 2026"
      intro="These terms set out the rules for using the Estimate mobile app and website. Please read them together with our Privacy Policy."
      sections={sections}
    />
  );
}

export default TermsAndConditions;
