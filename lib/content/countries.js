// The six countries in the homepage picker, in this order.
// Source: renderVals() in docs/redesign/reference/home.dc.html.
// w and h are the image's intrinsic size, for next/image.

export const COUNTRIES = [
  {
    name: "Russia",
    img: "/photos/ufa.webp",
    w: 1800,
    h: 1004,
    pos: "50% 50%",
    alt: "Bashkir State Medical University in Ufa",
    title: "16 state medical universities",
    facts: [
      ["Tuition a year", "1,97,000 to 4,30,000 rubles"],
      ["Three are priced in dollars", "4,000 to 6,000 USD, hostel included"],
      ["Six years of tuition", "from 11,82,000 rubles"],
    ],
  },
  {
    name: "Uzbekistan",
    img: "/images/fmiph/academic-block.png",
    w: 768,
    h: 1024,
    pos: "50% 50%",
    alt: "Academic block of the Fergana Medical Institute",
    title: "Fergana Medical Institute of Public Health",
    page: true,
    facts: [
      ["Taught in", "English"],
      ["First year, with mess", "8,200 USD"],
      ["From the third year", "4,650 USD a year"],
    ],
  },
  {
    name: "Kazakhstan",
    img: "/photos/meeting-kazakhstan-delegation.jpg",
    w: 1050,
    h: 1400,
    pos: "50% 88%",
    alt: "Our team meeting a Kazakhstan university delegation, with the two flags on the table",
    title: "South Kazakhstan Medical Academy, Shymkent",
    facts: [
      ["City", "Shymkent"],
      ["Fee sheets", "Sent in writing when you ask"],
    ],
  },
  {
    name: "Tajikistan",
    img: "/photos/event-tajik-national-university.jpg",
    w: 1050,
    h: 1400,
    pos: "50% 44%",
    alt: "Our event with representatives of Tajik National University",
    title: "Tajik National University, Dushanbe",
    facts: [
      ["City", "Dushanbe"],
      ["Fee sheets", "Sent in writing when you ask"],
    ],
  },
  {
    name: "Georgia",
    img: "/photos/tbilisi.webp",
    w: 1800,
    h: 1350,
    pos: "50% 50%",
    alt: "Old Tbilisi above the river",
    title: "Universities in Georgia, on request",
    facts: [
      ["Fee sheets", "Sent in writing when you ask"],
      ["Shortlist", "Matched to your NEET score"],
    ],
  },
  {
    name: "Kyrgyzstan",
    img: "/photos/bishkek.webp",
    w: 1800,
    h: 1350,
    pos: "50% 50%",
    alt: "Bishkek under snow-covered mountains",
    title: "Universities in Kyrgyzstan, on request",
    facts: [
      ["Fee sheets", "Sent in writing when you ask"],
      ["Shortlist", "Matched to your NEET score"],
    ],
  },
];

// Options of the "Preferred country" select in the call-back form, exactly as in the reference.
export const COUNTRY_OPTIONS = [
  "No preference yet",
  "Russia",
  "Uzbekistan",
  "Georgia",
  "Kazakhstan",
  "Tajikistan",
  "Kyrgyzstan",
];
