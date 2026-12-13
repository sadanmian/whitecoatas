// Drawn "404" map for the not-found page, in the same hand-drawn style as the office map
// (same ground, blocks, roads and pin). A dotted coral route wanders from "you" to a pin
// with a question mark. Not in the reference: the owner asked for an image that says
// "page not found" (13 Dec 2026), and the site uses no stock or generated images.
const DISPLAY = "var(--font-bricolage), system-ui, sans-serif";
const TEXT = "var(--font-instrument), system-ui, sans-serif";
const ROUTE = "M62 396C104 388 96 348 146 340S212 368 246 348 268 318 312 330";

export default function NotFoundMap() {
  return (
    <svg className="n-map" viewBox="0 0 400 500" role="img" aria-label="A drawn map with 404 on it: a dotted route wanders to a pin with a question mark. Page not found." style={{ display: "block", width: "100%", height: "100%" }}>
      <rect width="400" height="500" fill="#E9EEF8" />
      <g fill="#F4F7FD">
        <path d="M24 34l120 30-14 56-120-30z" />
        <path d="M262 22l118 30-12 48-118-30z" />
        <path d="M30 300l96 24-10 40-96-24z" />
        <path d="M280 430l110 28-8 34-110-28z" />
      </g>
      <path d="M118 -10C110 140 96 330 84 510" fill="none" stroke="#A9D3F0" strokeWidth="5" />
      <g fill="none" stroke="#fff" strokeLinecap="round">
        <path d="M-20 270L420 384" strokeWidth="9" />
        <path d="M230 -10L420 150" strokeWidth="7" />
        <path d="M190 510L250 300" strokeWidth="7" />
      </g>
      <path d="M-20 470L420 584" fill="none" stroke="#C3CFEC" strokeWidth="30" />
      <path d="M-20 470L420 584" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="14 12" />

      <text x="200" y="196" textAnchor="middle" fontSize="148" fontWeight="800" letterSpacing="-6" fill="#0B1640" style={{ fontFamily: DISPLAY }}>404</text>
      <text x="200" y="236" textAnchor="middle" fontSize="20" fontWeight="600" fill="#3B4775" style={{ fontFamily: TEXT }}>Page not found</text>

      <mask id="n-route-mask">
        <path className="n-route-draw" d={ROUTE} fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round" pathLength="1" />
      </mask>
      <path d={ROUTE} fill="none" stroke="#FF5B3A" strokeWidth="5" strokeLinecap="round" strokeDasharray="0.1 11" mask="url(#n-route-mask)" />

      <circle cx="62" cy="396" r="9" fill="#0B1640" stroke="#fff" strokeWidth="3" />
      <text x="62" y="374" textAnchor="middle" fontSize="15" fontWeight="600" fill="#0B1640" style={{ fontFamily: TEXT }}>You</text>

      <g className="n-pin">
        <path d="M318 332c-20-25-30-41-30-57a30 30 0 0 1 60 0c0 16-10 32-30 57z" fill="#FF5B3A" stroke="#0B1640" strokeWidth="2.5" strokeLinejoin="round" />
        <text x="318" y="287" textAnchor="middle" fontSize="30" fontWeight="800" fill="#0B1640" style={{ fontFamily: DISPLAY }}>?</text>
      </g>
    </svg>
  );
}
