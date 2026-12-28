# White Coat Abroad Studies — Design System

This file is the authoritative design system for the website. It was extracted on 2026-12-12 from the
owner-approved design ("D · Student, clean" and its sibling pages E to H). Follow it exactly for any UI
work. The exact source of every value is in `docs/redesign/reference/*.dc.html`; when this file and that
source disagree, the source wins and this file should be corrected.

## 1. Character

A student-facing brand made clean. One loud blue panel and one coral accent, on a white page with thin
rules and a lot of space. Real photographs presented as tilted photo prints with a pinned label. Big,
tight, heavy headlines. Motion is scroll-linked and explains what is on screen.

It must never look generated. That means:

- No invented proof: no made-up student counts, ratings, testimonials, logos or awards.
- No icon in front of every line, no badge or eyebrow label above headings, no emoji.
- Icons come from Phosphor (`@phosphor-icons/react`, "bold" weight, through `components/site/Icons.jsx`),
  chosen by the owner on 2026-12-13. Use one only where it says what will happen: call, WhatsApp,
  email, map or directions, hours. Never on headings, fee rows, FAQ, commitments or the facts strip.
- No gradient backgrounds, gradient text, glass cards or coloured side-borders on cards.
- No stock photos. Use only the photographs in `public/photos`, `public/images/fmiph` and the fee
  sheets in `public/russia`.
- Every section has its own layout. Do not repeat one section template down the page.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `royal` | `#1B4DBE` | Hero and CTA panels, active country name, links, the third fee card |
| `navy` | `#0B1640` | All text, dark section background, secondary buttons |
| `coral` | `#FF5B3A` | Actions only: primary buttons, the highlighted headline word, active markers, the map pin |
| `coral-hover` | `#FF7A5E` | Hover of coral circular controls |
| `white` | `#FFFFFF` | Page ground, cards |
| `tint` | `#F5F7FC` | Alternate section ground |
| `tint-hover` | `#F1F4FB` | Row hover and open-row ground |
| `blue-100` | `#E8EEFC` | Second payment card, table total row |
| `blue-200` | `#D5E0FB` | Third payment card |
| `blue-50` | `#DCE6FF` | Body text on royal, photo placeholders |
| `line` | `#E3E8F3` | Hairlines and card borders |
| `line-strong` | `#C9D1E6` | Chip and input borders |
| `line-soft` | `#D9E0F0` | Borders on the tint ground |
| `text-muted` | `#3B4775` | Secondary text on white and tint |
| `text-soft` | `#2C3766` | Long-form body text, text on the blue tints |
| `text-dim` | `#7C89B4` | Inactive country names, inactive tracker items, section numbers |
| `on-navy` | `#E4E9F8` | Body text on navy |
| `on-navy-muted` | `#C9D3F2` | Secondary text on navy |
| `navy-line` | `#2B3970` | Hairlines on navy |
| `status-open` | `#1E9E62` | Dot when the office is open |
| `status-closed` | `#C2452D` | Dot when the office is closed |
| `map-ground` | `#E9EEF8` | Drawn map background |

Rules:

- Coral means "you can press this" or "this is the active one". Never use it as a section background.
- Text on coral is navy. Text on royal and navy is white.
- Selection colour is royal with white text. Focus ring is `2px solid #1B4DBE`, offset 3px.

## 3. Typography

Fonts (Google Fonts, loaded with `next/font/google`):

- **Display:** Bricolage Grotesque, weights 600, 700, 800.
- **Text:** Instrument Sans, weights 400, 500, 600.

| Role | Font | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Hero headline | Bricolage | `clamp(52px, 7vw, 92px)` | 800 | 0.97 | -0.035em |
| Sub-page hero headline | Bricolage | `clamp(42px, 5.4vw, 72px)` | 800 | 1 | -0.035em |
| Section heading | Bricolage | `clamp(40px, 5vw, 68px)` (sub-pages `clamp(38px, 4.6vw, 64px)`) | 800 | 0.98 | -0.035em |
| Payment amount | Bricolage | `clamp(46px, 6vw, 80px)` | 800 | 0.9 | -0.04em |
| Country name | Bricolage | `clamp(36px, 5vw, 68px)` | 700 | 1.06 | -0.03em |
| Card heading | Bricolage | `clamp(26px, 2.6vw, 34px)` | 700 | 1.1 | -0.02em |
| Small heading | Bricolage | 22 to 24px | 600 to 700 | 1.15 to 1.3 | -0.01em |
| Lead paragraph | Instrument Sans | 18 to 20px | 400 | 1.55 | 0 |
| Body | Instrument Sans | 16 to 17px | 400 | 1.5 to 1.6 | 0 |
| Label, caption | Instrument Sans | 13 to 15px | 500 to 600 | 1.3 to 1.5 | 0 |

Rules:

- Headings end with a full stop and are short. Use `text-wrap: balance` on headings.
- Numbers in tables, fees and phone numbers use `font-variant-numeric: tabular-nums`.
- Fees are shown as printed (rupees with Indian digit grouping, rubles and US dollars unconverted).
- No letter-spacing tighter than -0.04em. No uppercase labels.

## 4. Layout

- Content width: `max-width: 1240px`, side padding 24px.
- Section padding: `clamp(56px, 7vw, 88px)` top and bottom.
- Two-column sections: `grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr))`, gap
  `clamp(32px, 5vw, 80px)`. They collapse to one column on a phone by themselves.
- Section grounds alternate: white, `tint`, white, `navy`, `tint`, white, `tint`.
- The hero and the final call-to-action on sub-pages sit in a royal panel inset from the page edge by
  `clamp(8px, 1.2vw, 16px)`, radius `clamp(20px, 2.4vw, 32px)`.

## 5. Shape and depth

| Element | Radius |
|---|---|
| Buttons, chips, tags, status pill | 999px |
| Cards, payment cards, form card, map | 28px |
| List and table containers | 20px |
| Photo print frame | 22px, with a 6px white border |
| Inputs | 12px |
| Fee sheet image | 10px |

Depth is used only for things that sit on top of the page:

- Photo print: `0 24px 44px -18px rgba(6,14,48,.7)`; on hover `0 36px 60px -20px rgba(6,14,48,.85)`.
- Tag on a print: `0 10px 20px -8px rgba(6,14,48,.65)`.
- Button hover: `0 12px 24px -12px rgba(11,22,64,.55)`.
- Floating WhatsApp button: `0 16px 30px -14px rgba(11,22,64,.7)`.

Cards on the page use a 1px `line` border and no shadow.

## 6. Components

- **Primary button:** coral pill, navy text, 600 weight, 56px tall in heroes and 50 to 54px elsewhere,
  with the arrow-swap icon on the right.
- **Secondary button:** navy pill with white text. **Outline button:** 1.5px navy (or white on royal) border.
- **Arrow swap:** a 20px box holding two copies of a north-east arrow. On hover the first flies out to
  the top right and the second slides in from the bottom left.
- **Photo print:** an absolutely placed wrapper, rotated 2 to 6 degrees, holding a framed image and one
  pill tag pinned over an edge. On hover it scales to 1.05, straightens and comes to the front. The tag
  is a child of the print so it always moves with it.
- **Highlighted word:** one word in a headline on a coral block, navy text, rotated -2.5 degrees.
- **Chip:** 44px pill with a `line-strong` border; the active chip is navy with white text.
- **Fee row:** a full-width button laid out as a grid; opening it reveals the printed fee sheet, tilted
  -1.5 degrees.
- **Payment card:** 28px radius card that sticks under the header so the cards stack as you scroll.
- **Accordion:** plus icon that rotates 45 degrees; the answer opens with `grid-template-rows`.
- **Input:** 52px tall, `line-strong` border, royal border and a soft royal ring on focus.
- **Floating WhatsApp button:** removed on 2026-12-13 at the owner's request; the sticky header's
  "WhatsApp us" pill (with the WhatsApp icon) is always in view.
- **Footer:** an inset royal panel like the hero (owner's choice, 2026-12-13): optional headline row
  with WhatsApp and call buttons, then four labelled columns (brand, Visit us, Talk to us, Explore),
  then the credit line and "Back to top".

## 7. Motion

One easing for almost everything: `cubic-bezier(.16, 1, .3, 1)`. The headline stamp uses
`cubic-bezier(.34, 1.56, .64, 1)`.

- **On load:** headline words rise one at a time; the highlighted word stamps in last; prints are dealt
  in like cards.
- **On scroll (CSS scroll-driven animations):** the header condenses and turns frosted; the hero panel
  shrinks back and dims as it leaves; prints drift at different speeds; payment cards sink as the next
  one covers them while a tracker highlights the current payment; divider lines draw in; photos move
  inside their frames; the map pin drops in.
- **On hover and press:** arrow swap, print straighten, row tint, chip press, country name nudge.
- **Micro-interactions (owner's choice, 2026-12-13):** royal panels stay plain (no texture); the
  office section's royal panel carries the office desk photo in a blue duotone that drifts on scroll
  and shows in full colour under the pointer (`components/site/PanelPhoto.jsx`); flight routes from
  India to the six countries on a royal band above the country picker, the selected one coral,
  clickable to pick (`components/home/RoutesBand.jsx`); a coral highlighter under a few heading words (`.d-hl`, at most
  one phrase per heading, three headings site-wide); print photos tilt toward the pointer; payment,
  year and country cards catch a soft light (`.d-spot`); main buttons lean toward the pointer
  (`.d-mag`, primary buttons only); the office map route draws on scroll. Pointer effects live in
  `components/site/MicroInteractions.jsx` and run only for a fine pointer without reduced motion.
- **More enhancements (owner's go-ahead, 2026-12-13):** payment amounts and Fergana year totals
  roll in like an odometer (`components/site/Odometer.jsx`; the server renders the final figure);
  on wide screens with a mouse, a fixed panel beside the fee table shows the printed sheet of the
  row being pointed at (owner's pick, 2026-12-28; it replaced a peek that followed the pointer); a compare panel puts up
  to three Russian universities side by side with the printed figures only, never added up or
  converted (`components/home/FeeCompare.jsx`); the call-back form shows the WhatsApp message live
  in a chat bubble; copy buttons beside the phone number and email (`components/site/CopyButton.jsx`);
  swipe between countries on touch screens, with dots; the Uzbekistan photo grows into the Fergana
  hero print through a view transition (`.d-vt-fergana`); royal share cards for links
  (`lib/ogCard.js`, `opengraph-image.js`).

Rules:

- The default, un-animated state is always the finished, fully visible layout. Motion is added on top
  inside `@media (prefers-reduced-motion: no-preference)` and `@supports (animation-timeline: view())`.
  Browsers without scroll-driven animations show the static layout.
- Do not add a JavaScript scroll or animation library.
- Animate `transform`, `opacity`, `clip-path`, `scale`, `rotate` and `translate`. Do not animate layout
  properties, except the header padding and the accordion rows that the design already animates.
- Do not add an entrance animation to a section that does not have one in the reference.

## 8. Content rules

- Show only what the owner has confirmed. Facts live in `lib/content/` and come from the fee sheets, the
  Google listing and the owner's answers recorded in `docs/redesign/PLAN.md`.
- WhatsApp is +91 94566 95915. Calls go to +91 95208 28685. Email is whitecoatabroadstudies@gmail.com.
- Office: Pinnacle Tower, Plot No. 8, near Advant Navis Business Park, Sector 142, Noida,
  Uttar Pradesh 201304. Monday to Saturday, 11 AM to 6 PM. Sunday closed.
- Write plainly, in the second person, in short sentences. No exclamation marks, no superlatives.
