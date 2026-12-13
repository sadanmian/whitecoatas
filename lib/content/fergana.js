// Fergana Medical Institute of Public Health. Facts and fees as on the previous
// app/universities/fergana-medical-institute/page.js; wording from the approved reference
// docs/redesign/reference/fergana.dc.html.

export const FERGANA_FACTS = [
  ["Established", "1991"],
  ["Type", "Government medical institute"],
  ["Taught in", "English"],
  ["Third year onwards", "4,650 USD a year"],
];

export const FERGANA_GLANCE = [
  ["University name", "Fergana Institute of Public Health (FMIPH)"],
  ["Location", "Fergana City, Uzbekistan"],
  ["Established", "1991"],
  ["University type", "Government Medical Institute"],
  ["Course offered", "MBBS / MD (General Medicine)"],
  ["Course duration", "6 years (5 years + 1 year internship)"],
  ["Medium of instruction", "English"],
  ["Recognition", "WHO, WDOMS, NMC Guidelines"],
  ["Departments", "19 academic departments"],
  ["Faculty", "147+ professors and associate professors"],
  ["Eligibility", "NEET qualified + 50% PCB"],
];

// The three year cards. card: the card's ground; rule / dt: colours of its inner rules and labels.
export const FERGANA_YEARS = [
  {
    label: "First year",
    total: "8,200 USD",
    card: { background: "#fff", border: "1px solid #E3E8F3" },
    rule: "#E3E8F3",
    dt: "#3B4775",
    rows: [
      ["University package", "7,000 USD"],
      ["Mess, compulsory", "1,200 USD"],
    ],
  },
  {
    label: "Second year",
    total: "6,600 USD",
    card: { background: "#E8EEFC" },
    rule: "#C9D5F2",
    dt: "#2C3766",
    rows: [
      ["University package", "5,400 USD"],
      ["Mess, compulsory", "1,200 USD"],
    ],
  },
  {
    label: "Third to sixth year",
    total: "4,650 USD",
    card: { background: "#1B4DBE", color: "#fff" },
    rule: "#4A72D4",
    dt: "#DCE6FF",
    rows: [
      ["University package, each year", "4,650 USD", true],
      ["Mess", "Optional"],
    ],
  },
];

export const FERGANA_PACKAGE = [
  ["Tuition fee", "3,600 USD"],
  ["Hostel fee", "750 USD"],
  ["Police registration", "300 USD"],
  ["Visa extension", "250 USD"],
  ["Health insurance", "100 USD"],
  ["FMGE/NExT coaching", "200 USD"],
  ["Administrative charges", "200 USD"],
  ["Additional first-year university charges", "1,600 USD"],
];
export const FERGANA_PACKAGE_TOTAL = ["Total university package", "7,000 USD"];

export const FERGANA_WHY = [
  "Government Medical Institute",
  "English Medium MBBS Program",
  "Affordable Tuition Fees",
  "Modern Laboratories and Simulation Centre",
  "19 Academic Departments",
  "147+ Experienced Faculty Members",
  "Clinical Training in Affiliated Hospitals",
  "Separate Boys' and Girls' Hostels",
  "Indian Mess Available",
  "Safe and Student-Friendly Campus",
  "FMGE/NExT Coaching Support",
  "Internationally Recognized Medical Degree",
];

export const FERGANA_CAMPUS = [
  { src: "/images/fmiph/campus-front.png", w: 768, h: 1024, alt: "Front view of the Fergana Medical Institute of Public Health building", caption: "Campus front view" },
  { src: "/images/fmiph/academic-block.png", w: 768, h: 1024, alt: "Academic block building and landscaped campus area", caption: "Academic block" },
  { src: "/images/fmiph/classroom.png", w: 1024, h: 768, alt: "Classroom with medical students during a lecture", caption: "Interactive classroom" },
  { src: "/images/fmiph/auditorium.png", w: 1024, h: 451, alt: "Large auditorium with students attending an academic session", caption: "Student auditorium" },
  { src: "/images/fmiph/library.png", w: 768, h: 1024, alt: "Library shelves with academic and medical reference books", caption: "Medical library" },
  { src: "/images/fmiph/campus-corridor.png", w: 768, h: 1024, alt: "Corridor with university emblems", caption: "Campus corridor" },
];

export const FERGANA_FACILITIES = [
  "Smart Classrooms",
  "Modern Medical Laboratories",
  "Digital Library",
  "Anatomy Museum",
  "Simulation Centre",
  "Research Laboratories",
  "Sports and Recreation Facilities",
  "Separate Boys' and Girls' Hostels",
  "Indian Mess",
  "Wi-Fi Campus",
  "24x7 Security",
  "Clinical Training in Affiliated Hospitals",
];

export const FERGANA_ELIGIBILITY = [
  "NEET UG qualified",
  "Minimum 50% in Physics, Chemistry and Biology (40% for reserved categories)",
  "Minimum age: 17 years",
  "Valid passport",
];

export const FERGANA_DOCUMENTS = [
  "Passport",
  "Class 10 mark sheet",
  "Class 12 mark sheet",
  "NEET score card",
  "Passport size photographs",
  "Medical fitness certificate",
];

export const FERGANA_CAREERS = [
  "FMGE/NExT (India)",
  "USMLE (USA)",
  "UKMLA (United Kingdom)",
  "DHA (Dubai)",
  "HAAD (Abu Dhabi)",
  "MOH (UAE)",
  "Postgraduate medical education worldwide",
];
