// "The money, straight." Five payments, in order.
// Source: docs/redesign/reference/home.dc.html, section #money.
// top: the sticky offset of each card. style: the card's own ground and text colour.
// bodyColor: colour of the card's paragraph.

export const PAYMENTS = [
  {
    amount: "Rs 0",
    title: "The first conversation",
    body: "Send the NEET score. You get a shortlist and the fee sheet for each university.",
    style: { top: "96px", background: "#F5F7FC", border: "1px solid #E3E8F3" },
    bodyColor: "#3B4775",
  },
  {
    amount: "Rs 30,000",
    title: "Advance, with your documents",
    body: "Deducted later from the consultancy charges. It is not an extra fee.",
    style: { top: "112px", background: "#E8EEFC" },
    bodyColor: "#2C3766",
  },
  {
    amount: "Rs 1,30,000",
    title: "Processing in India",
    body: "Admission letter, invitation letter, apostille, visa processing and our charges.",
    style: { top: "128px", background: "#D5E0FB" },
    bodyColor: "#2C3766",
  },
  {
    amount: "15,000 USD",
    title: "One-time charge",
    body: "Immigration clearance, university registration, airport pickup and support through the course.",
    style: { top: "144px", background: "#1B4DBE", color: "#fff" },
    bodyColor: "#DCE6FF",
  },
  {
    amount: "Every year",
    title: "Tuition and hostel",
    body: "Exactly what is printed on the university's fee sheet. Nothing added on top.",
    style: { top: "160px", marginBottom: "0", background: "#0B1640", color: "#fff" },
    bodyColor: "#C9D3F2",
  },
];

// The tracker beside the cards.
export const PAYMENT_STEPS = [
  "The first conversation",
  "Advance, with your documents",
  "Processing in India",
  "One-time charge",
  "Tuition and hostel, every year",
];
