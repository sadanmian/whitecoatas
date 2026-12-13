// The sixteen Russian universities, copied from the printed fee sheets in public/russia/.
// Source: renderVals() in docs/redesign/reference/home.dc.html.
// tag: "low" = under 3,00,000 rubles a year, "hostel" = hostel included, "" = neither.

const U = [
  ["Bashkir State Medical University", "Ufa", "3,99,120 rubles", "15,000 to 16,000 rubles", "23,94,720 rubles", "", "bashkir-state-medical-university"],
  ["Chechen State Medical University", "Grozny", "3,30,000 rubles", "300 to 500 USD", "19,80,000 rubles", "", "chechen-state-medical-university"],
  ["Crimea Federal University", "Simferopol", "3,30,000 rubles", "15,000 to 60,000", "19,80,000 rubles", "", "crima-federal-university"],
  ["Ingush State Medical University", "Magas", "1,97,000 rubles", "10,000 rubles", "11,82,000 rubles", "low", "ingush-state-medical-university"],
  ["Kabardino Balkarian Medical University", "Nalchik", "3,24,000 rubles", "15,000", "19,44,000 rubles", "", "kabardino-balkarian-medical-university"],
  ["Kemerovo State Medical University", "Kemerovo", "2,95,020 rubles", "18,000 rubles", "17,70,120 rubles", "low", "kemerovo-state-medical-university"],
  ["North Caucasian State Medical University", "Russia", "3,00,000 rubles", "18,000 rubles", "18,00,000 rubles", "", "north-caucasian-state-medical-university"],
  ["North Ossetian State Medical University", "Vladikavkaz", "3,10,000 rubles", "18,000 rubles", "18,60,000 rubles", "", "north-ossetian-state-medical-university"],
  ["Northern State Medical University", "Arkhangelsk", "3,20,000 rubles", "20,000 rubles", "19,20,000 rubles", "", "northern-state-medical-university"],
  ["Omsk State Medical University", "Omsk", "3,40,000 rubles", "40,000 rubles", "20,40,000 rubles", "", "omsk-state-medical-university"],
  ["Orenburg State Medical University", "Orenburg", "6,000 USD", "Included", "36,000 USD", "hostel", "orenburg-state-medical-university"],
  ["Perm State Medical University", "Perm", "5,500 USD", "Included", "33,000 USD", "hostel", "perm-state-medical-university"],
  ["Pskov State Medical University", "Pskov", "4,000 USD", "Included", "24,000 USD", "hostel", "pskov-state-medical-university"],
  ["Rostov State Medical University", "Rostov-on-Don", "3,26,000 rubles", "18,000 rubles", "19,56,000 rubles", "", "rostov-state-medical-university"],
  ["Sevastopol State Medical University", "Sevastopol", "2,65,000 rubles", "40,000 to 50,000", "15,90,000 rubles", "low", "sevastopol-state-medical-university"],
  ["Tver State Medical University", "Tver", "4,30,000 rubles", "10,000", "25,80,000 rubles", "", "tver-state-medical-university"],
];

// Every sheet is 989 x 1280.
export const SHEET_W = 989;
export const SHEET_H = 1280;

export const RUSSIA_FEES = U.map(([name, city, tuition, hostel, six, tag, file]) => ({
  name,
  city,
  tuition,
  hostel,
  six,
  tag,
  sheet: `/russia/${file}.jpeg`,
  alt: `Printed fee sheet for ${name}`,
  note: `Our printed sheet for ${name}. The figures in this row are copied from it. The one-time charge and what it covers are printed on it too.`,
}));

export const FEE_FILTERS = [
  { id: "all", label: "All sixteen" },
  { id: "low", label: "Under 3,00,000 rubles a year" },
  { id: "hostel", label: "Hostel included" },
];
