// Contact details, links, navigation and hours. Source: docs/redesign/PLAN.md section 6.1.

export const SITE_NAME = "White Coat Abroad Studies";
export const DOMAIN = "https://whitecoatas.in";

export const WHATSAPP_NUMBER = "919456695915";
export const WHATSAPP_DISPLAY = "+91 94566 95915";

export const PHONE_TEL = "tel:+919520828685";
export const PHONE_DISPLAY = "+91 95208 28685";
export const PHONE_SHORT = "95208 28685";

export const EMAIL = "whitecoatabroadstudies@gmail.com";

export const ADDRESS =
  "Pinnacle Tower, Plot No. 8, near Advant Navis Business Park, Sector 142, Noida, Uttar Pradesh 201304";

export const MAPS_PLACE_URL = "https://www.google.com/maps?cid=11606913799398222573";
export const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=White%20Coat%20Abroad%20Studies%2C%20Pinnacle%20Tower%2C%20Sector%20142%2C%20Noida";

// Google Maps embed (no API key) for the live map behind the drawn one.
export const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=White%20Coat%20Abroad%20Studies%2C%20Pinnacle%20Tower%2C%20Sector%20142%2C%20Noida&z=17&output=embed";

export const BROCHURE_URL = "/brochure.pdf";

// Main navigation. On the homepage these are in-page anchors; elsewhere they point at "/#...".
export const NAV = [
  { id: "countries", label: "Countries" },
  { id: "fees", label: "Fees" },
  { id: "money", label: "What you pay" },
  { id: "office", label: "Visit us" },
  { id: "questions", label: "Questions" },
];

export function navHref(id, onHome) {
  return onHome ? `#${id}` : `/#${id}`;
}

// Office hours in India time: Monday to Saturday, 11 AM to 6 PM. Sunday closed.
export const HOURS = {
  timeZone: "Asia/Kolkata",
  openMinutes: 660,
  closeMinutes: 1080,
};

// Footer photo credit, written from PLAN.md section 7: the owner, the Fergana institute and
// the three Wikimedia Commons photos still on the page (Ufa, Tbilisi, Bishkek). The names
// come from the reference credit line. OPEN ITEM (PLAN.md section 11): the owner still has
// to confirm which of GeoO and Almutamid took tbilisi.webp and bishkek.webp.
export const PHOTO_CREDIT =
  "Photographs: White Coat Abroad Studies; Fergana Medical Institute of Public Health; Wikimedia Commons: Vyacheslav Bukharov (CC BY-SA 4.0), GeoO (CC BY-SA 4.0), Almutamid (public domain).";
