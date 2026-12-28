import { EMAIL } from "./site";

// The cookie policy. Wording from the DPDP cookie policy in the Redacto console
// (staging.whitecoatas.in), with its placeholders filled (owner's answer, 28 Dec 2026: the
// site email for both the grievance officer and the privacy contact) and the category named
// "Essential", as on the banner. The cookie list itself comes live from Redacto.

const mail = (
  <a href={`mailto:${EMAIL}`} style={{ color: "#1B4DBE" }}>
    {EMAIL}
  </a>
);

export const COOKIE_UPDATED = "Last updated: 28 December 2026";

export const COOKIE_INTRO =
  "This cookie policy explains how White Coat Abroad Studies uses cookies and similar technologies on this website: what they are, which ones we use, and how you can control them.";

export const COOKIE_SECTIONS = [
  {
    title: "What cookies are",
    blocks: [
      { p: "Cookies are small text files that a website stores in your browser. They let the site remember things between pages and visits, such as your choices. Similar technologies, such as local storage and tracking pixels, work in a comparable way, and this policy covers them too." },
      {
        ul: [
          <><strong>First-party cookies</strong> are set by this website itself.</>,
          <><strong>Third-party cookies</strong> are set by other companies whose services we use on the site, such as analytics or advertising providers.</>,
        ],
      },
    ],
  },
  {
    title: "The cookies we use",
    blocks: [
      { p: "The list below shows the cookies on this site, grouped by category. It updates automatically whenever we publish a new scan of the site." },
      { declaration: true },
    ],
  },
  {
    title: "Your choices",
    blocks: [
      { p: "Essential cookies are always on, because the site cannot work without them. We use every other category only if you allow it." },
      { p: "You can change or withdraw your choice at any time. Open Cookie settings, here or in the footer of every page, change the categories you allow, and save. You can also block or delete cookies in your browser settings, but some parts of the site may then stop working." },
      { settings: "Open cookie settings" },
    ],
  },
  {
    title: "How long we keep your choice",
    blocks: [{ p: "We store your choice in a cookie on your device for 180 days. After that, we ask you again." }],
  },
  {
    title: "Your rights under the DPDP Act",
    blocks: [
      { p: "Under the Digital Personal Data Protection Act, 2023, you have the right to:" },
      {
        ul: [
          "withdraw your consent at any time, as easily as you gave it;",
          "ask for a summary of the personal data we process about you;",
          "ask us to correct, complete, update or erase your personal data;",
          "raise a grievance with us about how we handle your personal data.",
        ],
      },
      { p: <>To raise a grievance, write to our grievance officer at {mail}. If you are not satisfied with our response, you can complain to the Data Protection Board of India.</> },
    ],
  },
  {
    title: "Contact us",
    contact: true,
    blocks: [{ p: <>If you have questions about this policy or how we use cookies, write to us at {mail}.</> }],
  },
];
