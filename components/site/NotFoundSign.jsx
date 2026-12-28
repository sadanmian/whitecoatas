// Drawn signpost for the not-found page: three boards point to the homepage, the fees and
// the countries. Same palette and hand-drawn style as the 404 map. Not in the reference:
// the owner asked for images that say "page not found" (13 Dec 2026), and the site uses
// no stock or generated images.
const DISPLAY = "var(--font-bricolage), system-ui, sans-serif";

// A board 210 wide and 52 tall whose pointed end faces right (dir 1) or left (dir -1).
function board(x, y, dir) {
  const w = 210, h = 52, tip = 26;
  return dir > 0
    ? `M${x} ${y}h${w - tip}l${tip} ${h / 2} -${tip} ${h / 2}h-${w - tip}z`
    : `M${x + w} ${y}h-${w - tip}l-${tip} ${h / 2} ${tip} ${h / 2}h${w - tip}z`;
}

export default function NotFoundSign() {
  return (
    <svg className="n-sign" viewBox="0 0 400 500" role="img" aria-label="A drawn signpost with boards pointing to the homepage, the fees and the countries." style={{ display: "block", width: "100%", height: "100%" }}>
      <rect width="400" height="500" fill="#F5F7FC" />
      <path d="M-20 420C80 380 160 392 230 410S340 430 420 400V520H-20z" fill="#E3E8F3" />
      <path d="M-20 452C90 428 190 436 260 448S360 462 420 444V520H-20z" fill="#D9E0F0" />
      <circle cx="318" cy="96" r="30" fill="#E8EEFC" />

      <rect x="191" y="112" width="18" height="330" rx="6" fill="#0B1640" />
      <ellipse cx="200" cy="444" rx="44" ry="8" fill="#C9D1E6" />

      <g className="n-board n-b1">
        <path d={board(150, 132, 1)} fill="#FF5B3A" stroke="#FF5B3A" strokeWidth="6" strokeLinejoin="round" />
        <text x="164" y="166" fontSize="26" fontWeight="700" fill="#0B1640" style={{ fontFamily: DISPLAY }}>Homepage</text>
      </g>
      <g className="n-board n-b2">
        <path d={board(40, 212, -1)} fill="#fff" stroke="#0B1640" strokeWidth="3" strokeLinejoin="round" />
        <text x="236" y="246" textAnchor="end" fontSize="26" fontWeight="700" fill="#0B1640" style={{ fontFamily: DISPLAY }}>Fees</text>
      </g>
      <g className="n-board n-b3">
        <path d={board(150, 292, 1)} fill="#1B4DBE" stroke="#1B4DBE" strokeWidth="6" strokeLinejoin="round" />
        <text x="164" y="326" fontSize="26" fontWeight="700" fill="#fff" style={{ fontFamily: DISPLAY }}>Countries</text>
      </g>
      <circle cx="200" cy="118" r="7" fill="#0B1640" />
    </svg>
  );
}
