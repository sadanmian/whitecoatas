# Build plan: White Coat Abroad Studies website redesign

You are building the production website from designs the owner has already approved. Nothing in the
design is open for reinterpretation. Your job is to make the Next.js site look and behave exactly like
the approved previews, on every page.

Read this whole file before writing code. Then read `DESIGN.md` at the project root.

---

## 1. What "done" means

1. Every route below renders a page that matches its reference in layout, type, colour, spacing, copy,
   images, motion and interaction.
2. The old homepage sections and every invented claim are gone from the codebase.
3. `pnpm lint` and `pnpm build` pass, and the browser console is clean (no hydration errors).
4. Each page has been checked in a real browser at 390, 768, 1280 and 1440 px wide.

| Route | Reference source | Reference screenshots |
|---|---|---|
| `/` | `docs/redesign/reference/home.dc.html` | `screens/home-01.jpg` to `home-11.jpg` |
| `/universities/fergana-medical-institute` | `reference/fergana.dc.html` | `screens/fergana-01.jpg` to `fergana-10.jpg` |
| `/privacy-policy` | `reference/privacy-policy.dc.html` | `screens/privacy-policy-01.jpg` to `-03.jpg` |
| not-found (404) | `reference/not-found.dc.html` | `screens/not-found-01.jpg` |
| `/internal-support` | `reference/internal-support.dc.html` | `screens/internal-support-01.jpg` to `-03.jpg` |

The live, scrollable previews are at https://claude.ai/artifact/2ULcEkagG6Ehx8pw9tGTsw (artboards
"D · Student, clean", "E · Fergana page", "F · Privacy policy", "G · Page not found",
"H · Internal support"). Open an artboard with the expand icon to see its motion. If you have a browser
tool, compare against these as you build. Artboards A, B and C are rejected directions: ignore them.

## 2. Rules that are not negotiable

- **Exact values.** Copy every size, colour, radius, shadow, easing, duration and `clamp()` from the
  reference source. Do not round to a Tailwind scale step or a 4/8 px grid.
- **Exact copy.** Use the text in the reference word for word. Do not rewrite, shorten or add text.
- **No invented proof.** No student counts, ratings, testimonials, awards, partner logos or "years of
  experience". The old site had these and they were all unverified. They must not come back.
- **Only the supplied images.** See section 7. No stock photos, no generated images, no icon packs
  beyond the few inline SVGs in the reference.
- **Keep what already works.** The Redacto consent script in `app/layout.js`, the
  `suppressHydrationWarning` attributes on `<html>` and `<body>`, `public/robots.txt`'s rule for
  `/internal-support`, and the `noindex` metadata on that page all stay.
- **Plain JavaScript.** No TypeScript. Next.js 15 App Router, React 19.
- **No new animation or scroll library.** Motion is CSS, as in the reference.

## 3. Setup

- Package manager: `pnpm`. Dev server: `pnpm dev --port 3002`. Ports 3000 and 3001 belong to the
  owner's other projects, so do not use or stop them.
- Never run `pnpm build` while the dev server is running: both write to `.next`.
- Start from an up-to-date `staging` and create a new branch for the build, for example
  `feat/redesign-build`. `staging` already contains everything this plan refers to: the hydration fix
  in `app/layout.js`, `DESIGN.md`, `docs/redesign/`, `public/brand/` and `public/photos/`.
- Do not reuse `feat/redesign-student-clean`. That branch carried this handoff and was squash-merged
  into `staging` as pull request #29.
- Push or open a pull request to `staging` only when the owner asks.
- Commit only when the owner asks. When you do, use small commits per step in section 10.

## 4. How to read the reference files

Each `*.dc.html` file is the complete source of one approved page. It was written for a preview
runtime, so translate these constructs:

| In the reference | In the Next.js build |
|---|---|
| Inline `style="..."` on an element | The exact layout and look of that element. Port it as is. |
| The `<style>` block inside `<helmet>` | Classes for hover, focus, responsive rules and all motion. Port it as is, with the one change below. |
| `{{ name }}` | A value computed in the `renderVals()` method of the script at the bottom of the file. |
| `<sc-for list="{{ rows }}" as="r">` | `rows.map((r) => ...)` |
| `<sc-if value="{{ flag }}">` | `{flag && ...}` |
| `onClick="{{ x.pick }}"`, `this.state`, `this.setState` | React state and handlers in a client component. |
| `class Component extends DCLogic { renderVals() {...} }` | The data and logic for the page. Move the data to `lib/content/` and the state into client components. |
| `hint-placeholder-*` attributes, `<x-dc>`, `<helmet>`, `support.js` | Preview-only. Drop them. |
| `href="Clean.dc.html"` | `/` |
| `href="Fergana.dc.html"` | `/universities/fergana-medical-institute` |
| `href="Privacy.dc.html"` | `/privacy-policy` |

**The one change to the CSS.** Every motion block in the reference is wrapped like this:

```css
@media (prefers-reduced-motion: no-preference) and (max-height: 1500px) {
  @supports (animation-timeline: view()) { ... }
}
```

The `and (max-height: 1500px)` part exists only so the design canvas could show a static overview.
**Remove it in production**, keeping `prefers-reduced-motion: no-preference` and the `@supports` test.
If you leave it in, visitors with tall monitors get no motion.

The sub-page files (`fergana`, `privacy-policy`, `not-found`, `internal-support`) each repeat the whole
homepage `<style>` block and then add their own rules at the end (prefixed `f-`, `p-`, `n-`, `s-`). The
shared rules are identical in all five files.

Class prefix `d-` is the shared design language. Keep the class names or rename them consistently, but
keep every declaration.

## 5. Architecture

Create this structure. Server components by default; add `"use client"` only where listed.

```
app/
  layout.js                  fonts, metadata, consent script (keep), <SiteHeader/>-free shell
  globals.css                Tailwind import + design tokens + the ported shared stylesheet
  page.js                    homepage: composes the sections below
  not-found.js               404 page
  privacy-policy/page.js
  internal-support/page.js
  universities/fergana-medical-institute/page.js
components/site/
  SiteHeader.jsx             sticky header, nav, mobile menu            (client: menu state)
  SiteFooter.jsx
  WhatsAppFab.jsx            floating WhatsApp button
  ArrowSwap.jsx              the two-arrow hover icon
  PhotoPrint.jsx             tilted framed photo with a pinned tag
  Button.jsx                 primary / secondary / outline pill link
components/home/
  Hero.jsx
  FactsStrip.jsx
  CountryPicker.jsx          (client)
  FeeList.jsx                (client) filters, show-all, expandable rows with fee sheets
  Payments.jsx               sticky stacking cards + tracker
  Commitments.jsx            navy section with the three event prints
  Office.jsx                 photos, address, hours, map
  OpenStatus.jsx             (client) live open/closed pill and "Today" tag
  OfficeMap.jsx              the drawn SVG map
  Faq.jsx                    (client)
  Contact.jsx                (client) call-back form that opens WhatsApp
components/fergana/          sections of the Fergana page (CampusReel.jsx etc.)
components/privacy/          Toc.jsx and the section list
lib/content/
  site.js                    contact details, links, nav, hours
  countries.js               the six countries
  russia-fees.js             the sixteen universities
  payments.js, faq.js
  fergana.js                 all Fergana page data
  privacy.js                 the policy text
lib/whatsapp.js              builds wa.me links with a prefilled message
```

Styling approach: port the shared `<style>` block into `app/globals.css` (or one imported stylesheet)
unchanged apart from the `max-height` removal. For the inline styles, use either JSX `style` objects or
your own classes with the same declarations. Tailwind utilities are fine only where they produce the
identical value. Remove the existing `* { font-family: "Varela Round" !important }` rule, the old
theme variables that nothing uses any more, and the Varela Round `<link>` tags in `app/layout.js`.

Fonts: load **Bricolage Grotesque** (weights 600, 700, 800; it is a variable font with an optical-size
axis, so use the variable version) and **Instrument Sans** (400, 500, 600) with `next/font/google`, and
expose them so the `font-family` values in the reference resolve to them.

## 6. Behaviour that the reference shows only partly

The previews fake a few things. Build them for real as follows.

### 6.1 Contact details and links (use everywhere)

| Thing | Value |
|---|---|
| WhatsApp | `+91 94566 95915` → `https://wa.me/919456695915` |
| Calls | `+91 95208 28685` → `tel:+919520828685` |
| Email | `whitecoatabroadstudies@gmail.com` |
| Address | Pinnacle Tower, Plot No. 8, near Advant Navis Business Park, Sector 142, Noida, Uttar Pradesh 201304 |
| Hours | Monday to Saturday, 11 AM to 6 PM (India time). Sunday closed. |
| Google Maps place | `https://www.google.com/maps?cid=11606913799398222573` |
| Directions | `https://www.google.com/maps/dir/?api=1&destination=White%20Coat%20Abroad%20Studies%2C%20Pinnacle%20Tower%2C%20Sector%20142%2C%20Noida` |
| Domain | `https://whitecoatas.in` |
| Brochure | `/brochure.pdf` (the "Download the brochure" footer link) |

Do not use the short `maps.app.goo.gl` link: it failed to load when opened from the preview. Open the
two Maps links and all WhatsApp links in a new tab with `rel="noopener"`.

### 6.2 WhatsApp messages

Every WhatsApp button opens `https://wa.me/919456695915?text=<encoded message>`. Build the link in
`lib/whatsapp.js`. Messages:

| Button | Prefilled message |
|---|---|
| Header "WhatsApp us", floating button, "WhatsApp +91 94566 95915" links | `Hello, I would like to know about MBBS abroad.` |
| Hero "Send your NEET score" | `Hello, my NEET score is ___. Please send me a shortlist with the fee sheets.` |
| "Get the {Country} fee sheets" | `Hello, please send me the fee sheets for {Country}.` |
| Fee row "Ask about this university" | `Hello, I would like to know more about {University name}.` |
| Fergana "Ask about Fergana" | `Hello, I would like to know more about Fergana Medical Institute of Public Health.` |
| 404 "Or ask us on WhatsApp" | `Hello, I could not find a page on your website. Can you help?` |

### 6.3 The call-back form (homepage, `#contact`)

The owner chose: no backend. Submitting opens WhatsApp with the details typed in.

- Fields: Your name (required), Phone number (required, 10 digits after removing spaces and an optional
  `+91`), NEET score (optional), Preferred country (select; options exactly as in the reference).
- On submit, open the WhatsApp link in a new tab with this message, omitting lines that are empty:

  ```
  Hello, please call me back.
  Name: {name}
  Phone: {phone}
  NEET score: {score}
  Preferred country: {country}
  ```

- After submitting, the button arrow becomes the drawn tick (as in the reference) and the status line
  reads: `WhatsApp is opening with your details. Press send there.` This replaces the reference's
  "Preview only" line.
- Show validation under the field in `#C2452D`, 14px: `Enter your name.` / `Enter a 10-digit phone number.`
  Link each message to its input with `aria-describedby` and set `aria-invalid`.

### 6.4 Open / closed status (homepage, `#office`)

The reference computes this in `renderVals()` from the India time zone. In Next.js this must run **on
the client after mount**, otherwise the server and browser clocks produce a hydration mismatch.

- Server render: the pill reads `Monday to Saturday, 11 AM to 6 PM` with no dot, and no "Today" tag.
- After mount: apply the reference logic (`Open now, until 6 PM` / `Closed now. Opens at 11 AM today` /
  `Closed now. Opens 11 AM tomorrow` / `Closed now. Opens 11 AM Monday`), the green or red dot, and the
  "Today" tag on the matching row.

### 6.5 Fee list (homepage, `#fees`)

- Three filter chips; "All sixteen" shows six rows and a "Show all sixteen" button, the other two show
  all their matches. Changing the filter closes any open row.
- One row open at a time. A row is a real `<button aria-expanded>`.
- The sheet images are the owner's originals in `public/russia/`. Do not mount a row's image until that
  row has been opened once, so the page does not download sixteen sheets up front. Use `next/image`.
- Keep the note under each sheet about the office having moved.

### 6.6 Country picker (homepage, `#countries`)

- Six countries in this order: Russia, Uzbekistan, Kazakhstan, Tajikistan, Georgia, Kyrgyzstan.
- All six images are stacked and cross-fade; each has its own `object-position` (in the reference data).
- Re-run the fact animation on every change (the reference alternates two identical keyframe names; a
  React `key` on the panel does the same job).
- Uzbekistan alone shows the extra link "See the full Fergana page".

### 6.7 Internal support video

The reference shows a still with a play button because the preview cannot embed video. In production
keep the existing behaviour from the current page: a `youtube-nocookie.com` iframe inside the 16:9,
28px-radius frame, with `suppressHydrationWarning` on the iframe (the consent script strips and restores
its `src`). Keep the `YOUTUBE_VIDEO_ID` constant. Drop the line "On the live site this is the YouTube
player…". The current ID is a public sample clip; the owner will supply the real one.

### 6.8 Mobile navigation (not in the reference)

Below 820px the reference hides the nav links and offers no menu. Add one, in the design language:

- A 44px menu button in the header (two navy bars that become a cross), before the "WhatsApp us" pill.
- It opens a full-width white sheet under the header listing the five links at 22px Bricolage 700, each
  with a `line` rule above it, then "Call 95208 28685" as an outline button.
- It closes on link click, on Escape and when the viewport becomes wider than 820px. Trap nothing; it is
  not a modal. Set `aria-expanded` and `aria-controls` on the button.

This is the only place where you design something new. Keep it this plain.

### 6.9 Navigation targets

- On the homepage the nav links are in-page anchors (`#countries`, `#fees`, `#money`, `#office`,
  `#questions`). On every other page they point to `/#countries` and so on.
- The logo links to `/`. Fergana's back link goes to `/#countries`. Privacy and internal-support back
  links go to `/`.
- Footer: Fees `/#fees`, Countries `/#countries`, Download the brochure `/brochure.pdf`, Privacy policy
  `/privacy-policy`.

## 7. Images

All files already exist in the repo. The reference files already use these paths.

| Path | What it is | Credit |
|---|---|---|
| `public/brand/crest.png` | The shield cropped from the logo | Owner |
| `public/photos/office-desk.jpg`, `office-room.jpg` | The Noida office | Owner |
| `public/photos/event-tajik-national-university.jpg` | Owner's event with Tajik National University | Owner |
| `public/photos/meeting-kazakhstan-delegation.jpg` | Owner's team with a Kazakhstan university delegation | Owner |
| `public/photos/airport-diaries-skma.jpg` | Owner's poster of a batch leaving for SKMA, Shymkent | Owner |
| `public/photos/ufa.webp` | Bashkir State Medical University, Ufa | Wikimedia Commons, Vyacheslav Bukharov, CC BY-SA 4.0 |
| `public/photos/tbilisi.webp` | Old Tbilisi | Wikimedia Commons (verify author and licence, see section 11) |
| `public/photos/bishkek.webp` | Bishkek | Wikimedia Commons (verify author and licence, see section 11) |
| `public/images/fmiph/*.png` | Fergana campus photos and seal | Fergana Medical Institute of Public Health |
| `public/russia/*.jpeg` | The sixteen printed fee sheets | Owner |

- Use `next/image` for every photo, with correct `sizes`. Give the hero prints `priority`.
- The footer credit line in `home.dc.html` still lists photographers whose photos are no longer on the
  page. Write the credit from this table instead: owner, Fergana institute, and the three Wikimedia
  photos actually used.
- After the build, delete the old stock images in `public/images/*.jpg` and `public/images/logo.png` if
  nothing references them. Keep `public/images/fmiph/`, `public/logo*.png`, `public/russia/` and
  `public/brochure.pdf`.

## 8. Page specifications

The reference source is the specification. These notes say what each part is for and what to watch.

### 8.1 Shared shell (all pages)

- **Header** (`.d-head`): sticky, white at 90% with a 14px backdrop blur and a `line` bottom border.
  With scroll-driven animations it starts transparent with 22px vertical padding and condenses over the
  first 140px of scroll. Crest 44px, wordmark in Bricolage 700 19px, five links, coral "WhatsApp us".
- **Floating WhatsApp button** (`.d-wa`): on the homepage, Fergana and privacy pages. Not on 404 or
  internal support. It fades in between 260px and 480px of scroll.
- **Footer**: crest and name, four links, the address line, the photo credit line.
- Theme the browser surfaces as the reference does: selection colour, focus ring, `scrollbar-color`,
  `scroll-margin-top: 96px` on anchor targets, smooth scrolling unless reduced motion is set.

### 8.2 Homepage, top to bottom

1. **Hero** (royal panel). Headline "You're still becoming a doctor." with "still" on the coral block.
   Words rise in one by one; "still" stamps in at 0.55s. Three photo prints (Bishkek, Tbilisi, Ufa) are
   dealt in, drift at three speeds as the hero leaves, and straighten on hover. The panel scales to 0.93
   and dims while it scrolls away.
2. **Facts strip**: four definition pairs over one rule.
3. **Country picker** `#countries`: see 6.6.
4. **Fee list** `#fees` (tint): see 6.5.
5. **Payments** `#money`: left column sticks at 108px and holds the heading, a line of text and the
   five-item tracker. Right column holds five cards that each stick 16px lower than the last (96, 112,
   128, 144, 160px) so they stack. With scroll-driven animations each covered card scales to 0.95 and
   the tracker highlights the current payment. The `animation-range` percentages in the reference were
   tuned by eye for a 720 to 800px tall viewport; check them at 900px and 1100px tall and adjust the
   percentages if the tracker runs ahead of or behind the cards. Keep the effect, not the numbers.
6. **Commitments** (navy): heading, four statements whose top rules draw in, and three prints: the
   Kazakhstan delegation meeting, the Tajik National University event and the Airport Diaries poster.
7. **Office** `#office` (tint): large office photo with the second photo as a print, heading, address,
   live status (6.4), hours, "Get directions" and "Call", then the drawn map as one link to Google Maps.
   Keep the drawn SVG map exactly; do not replace it with an embedded Google map.
8. **FAQ** `#questions`: four questions, first one open.
9. **Contact** `#contact` (tint): heading, call number, WhatsApp, email, address and the form (6.3).

### 8.3 Fergana page

Hero panel with the back link, the institute name with "Fergana" on the coral block, two prints and the
round seal; facts strip; "The institute at a glance" (sticky heading, eleven rows); "The fee, year by
year" (three cards, then the first-year package table: a real `<table>` with `<thead>`, `<tbody>`,
`<tfoot>`); "Why families choose FMIPH" (twelve plain items in three columns); "The campus" (navy): a
pinned section where six photos slide sideways as you scroll, and a normal horizontally scrollable row
when scroll-driven animations are unavailable; "On campus" chips; "Who can apply" and "Documents to
bring" cards; "After the degree"; the royal call-to-action panel.

All facts and fees on this page come from the current
`app/universities/fergana-medical-institute/page.js`. Keep its `metadata` export.

### 8.4 Privacy policy

Tint header band with the title, effective date and two intro paragraphs; then a two-column body: a
sticky "On this page" list and the nine sections. With scroll-driven animations a 3px coral progress
line grows across the top of the page and the list highlights the section in view (each section owns a
named view timeline; the container declares them with `timeline-scope`). The policy wording is
unchanged from the current page. Section 9 uses the new contact details.

### 8.5 Not found

Royal panel: "Error 404", "This page isn't here." with "isn't" on the coral block, a line of text,
"Back to the homepage" and "Or ask us on WhatsApp", and two prints, the second of which drops in and
lands tilted. Header and footer, no floating button. Remove the old stethoscope icons and joke copy.

### 8.6 Internal support

Tint header band with the title and the navy "Unlisted page, for the team only" pill; the video (6.7);
"What this covers" (four plain items); "Still need help?" card. Keep `robots: { index: false, ... }`.

## 9. Metadata and SEO

- `app/layout.js`: set `metadataBase` to `https://whitecoatas.in`; update `openGraph.url` to match;
  keep the existing title and description. Remove the duplicate `<meta name="viewport">` and the font
  `<link>` tags from `<head>`; keep the Redacto `<script>` and its preconnect.
- `viewport.themeColor` and `app/manifest.js` `theme_color`: `#1B4DBE`.
- `public/robots.txt`: change the sitemap line to `https://whitecoatas.in/sitemap.xml`. Leave the rest.
- Add one `application/ld+json` block on the homepage of type `EducationalOrganization` with the name,
  URL, logo, the address above, `telephone` `+91 95208 28685`, opening hours (Mo-Sa 11:00-18:00) and
  `geo` (28.5006604, 77.4103084). Do **not** add `aggregateRating` or reviews.

## 10. Order of work

1. Branch, fonts, tokens, shared stylesheet, `lib/content/*`, `lib/whatsapp.js`.
2. Shared shell: header (with mobile menu), footer, floating button, `ArrowSwap`, `PhotoPrint`, `Button`.
3. Homepage sections in page order. Check each against its screenshot before starting the next.
4. Fergana page. 5. Privacy policy. 6. Not found. 7. Internal support.
8. Delete what is no longer used: `components/Header.jsx`, `HeroSection.jsx`, `AboutSection.jsx`,
   `CountriesSection.jsx`, `UniversitiesSection.jsx`, `ServicesSection.jsx`,
   `TestimonialsSection.jsx`, `FAQSection.jsx`, `ContactSection.jsx`, `Footer.jsx`,
   `WhatsAppButton.jsx`, `components/ui/*`, `lib/utils.js` and `components.json` if unused. Then remove
   packages with no remaining imports (`framer-motion`, `motion`, `lucide-react`,
   `class-variance-authority`, `clsx`, `tailwind-merge`, `@radix-ui/react-slot`, `tw-animate-css`).
9. Metadata (section 9). 10. Verification (section 12).

## 11. Open items to raise with the owner (do not block on them)

- **Photo credits:** confirm the Wikimedia author and licence for `tbilisi.webp` and `bishkek.webp`
  before launch. Earlier notes list "GeoO (CC BY-SA 4.0)" and "Almutamid (public domain)" among the
  credits but do not say which photo is whose.
- **Fergana founding year:** the page says "Established 1991"; the institute's seal says 2020.
- **Kazakhstan and Tajikistan fees:** not supplied yet, so those cards say "Sent in writing when you ask".
- **"State" universities:** the hero says "Medical universities in six countries" because it is not
  confirmed that SKMA and Tajik National University are state-run.
- **Internal support video:** the YouTube ID is still a public sample clip.
- **Fee sheets:** they print the old Okhla address and whitecoatas.tech; the owner chose to show them
  with the "office has moved" note until new sheets exist.

## 12. Verification

Do all of this before saying the work is finished, and report what you actually checked.

1. `pnpm dev --port 3002`, then open each route. Console must show no errors or hydration warnings.
2. At 1440px wide, compare every section with its screenshot in `docs/redesign/reference/screens/`.
   The screenshots are 60% scale captures of a 1456 to 1512px wide window.
3. Scroll each page slowly and confirm each motion in section 8 happens, and that nothing is left
   half-faded when you stop scrolling.
4. Interactions: header condenses; mobile menu opens and closes; every country switches; each filter
   chip; "Show all sixteen"; open and close two fee rows; FAQ items; form validation and the WhatsApp
   message text; Maps links; the status pill shows a sensible state for the current India time.
5. Widths 390, 768 and 1280: no horizontal scroll, no clipped or overlapping text, headings wrap
   cleanly, tap targets at least 44px, the fee rows stack with their labels (the reference has the
   `≤820px` rules for this).
6. Set "reduce motion" in the OS: the page must be complete and static.
7. Firefox (no scroll-driven animations): the page must be complete; the Fergana campus row scrolls
   sideways by hand.
8. Keyboard: tab through the header, the country picker, the fee rows, the FAQ and the form. Focus must
   always be visible.
9. Stop the dev server, then `pnpm lint` and `pnpm build`.

If something in the reference cannot be reproduced exactly, say so and say what you did instead. Do not
quietly substitute.
