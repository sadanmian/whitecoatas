// The privacy policy. Wording unchanged from the previous page; headings and section 9 as in
// docs/redesign/reference/privacy-policy.dc.html. Each block is { p } or { ul }.

export const PRIVACY_EFFECTIVE = "Effective date: 01 February 2026";

export const PRIVACY_INTRO = [
  'White Coat Abroad Studies ("we," "our," "us") respects your privacy and is committed to protecting the personal information you share with us.',
  "This Privacy Policy explains how we collect, use, and protect your information when you visit our website or submit your details through our forms, advertisements, or contact channels.",
];

export const PRIVACY_SECTIONS = [
  {
    title: "Information we collect",
    blocks: [
      { p: "When you fill out an enquiry form, pre-registration form, or contact us, we may collect:" },
      {
        ul: [
          "Full Name",
          "Phone Number",
          "Email Address",
          "City/State",
          "NEET Qualification Status",
          "Preferred Country/University for MBBS",
          "Any other details you voluntarily provide",
        ],
      },
    ],
  },
  {
    title: "How we use your information",
    blocks: [
      { p: "We use the collected information only for:" },
      {
        ul: [
          "Providing MBBS abroad admission guidance",
          "Sending university details, fee structure, and counselling support",
          "Contacting you via call, WhatsApp, email, or SMS",
          "Processing your pre-registration and admission application",
          "Improving our services and student support",
        ],
      },
    ],
  },
  {
    title: "Sharing of information",
    blocks: [
      { p: "We do not sell, rent, or trade your personal information. Your data may only be shared with:" },
      {
        ul: [
          "Partner universities abroad (only for admission purposes)",
          "Authorized staff members for counselling support",
          "Government authorities if legally required",
        ],
      },
    ],
  },
  {
    title: "Data protection and security",
    blocks: [
      { p: "We take reasonable security measures to protect your personal data from:" },
      { ul: ["Unauthorized access", "Misuse", "Loss or alteration"] },
      { p: "However, no online platform can guarantee 100% security." },
    ],
  },
  {
    title: "Cookies and tracking",
    blocks: [
      { p: "Our website may use cookies or similar technologies to:" },
      {
        ul: [
          "Improve user experience",
          "Analyze website traffic",
          "Run advertising campaigns (Facebook/Instagram/Google)",
        ],
      },
      { p: "You may disable cookies in your browser settings." },
    ],
  },
  {
    title: "Third-party links",
    blocks: [
      { p: "Our website may contain links to third-party sites (universities, payment portals, etc.)." },
      { p: "We are not responsible for the privacy practices of those websites." },
    ],
  },
  {
    title: "Your consent",
    blocks: [
      { p: "By submitting your information on our website or forms, you consent to this Privacy Policy and agree to be contacted by White Coat Abroad Studies." },
    ],
  },
  {
    title: "Updates to this policy",
    blocks: [
      { p: "We may update this Privacy Policy from time to time." },
      { p: "Any changes will be posted on this page with a revised effective date." },
    ],
  },
  {
    title: "Contact us",
    contact: true,
    blocks: [{ p: "If you have any questions regarding this Privacy Policy, contact us:" }],
  },
];
