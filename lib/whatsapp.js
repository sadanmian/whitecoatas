import { WHATSAPP_NUMBER } from "@/lib/content/site";

// Prefilled messages. Source: docs/redesign/PLAN.md section 6.2.
export const WA_MESSAGES = {
  general: "Hello, I would like to know about MBBS abroad.",
  neet: "Hello, my NEET score is ___. Please send me a shortlist with the fee sheets.",
  fergana: "Hello, I would like to know more about Fergana Medical Institute of Public Health.",
  notFound: "Hello, I could not find a page on your website. Can you help?",
};

export const countryMessage = (country) =>
  `Hello, please send me the fee sheets for ${country}.`;

export const universityMessage = (name) =>
  `Hello, I would like to know more about ${name}.`;

// Fee compare: "Hello, please send me the fee sheets for A, B and C."
export function compareMessage(names) {
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0];
  return `Hello, please send me the fee sheets for ${list}.`;
}

// Call-back form message (PLAN.md section 6.3). Empty lines are left out.
export function callbackMessage({ name, phone, score, country }) {
  const lines = ["Hello, please call me back."];
  if (name) lines.push(`Name: ${name}`);
  if (phone) lines.push(`Phone: ${phone}`);
  if (score) lines.push(`NEET score: ${score}`);
  if (country) lines.push(`Preferred country: ${country}`);
  return lines.join("\n");
}

export function waLink(message = WA_MESSAGES.general) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
