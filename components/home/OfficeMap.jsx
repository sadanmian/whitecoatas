import { MAPS_PLACE_URL } from "@/lib/content/site";

// The drawn map, as one link to the Google Maps place. Kept exactly as in the reference;
// the pin drops in (.d-pin) and the coral ring pings (.d-ping).
export default function OfficeMap() {
  return (
    <a className="d-map" target="_blank" rel="noopener" href={MAPS_PLACE_URL} aria-label="Open the office location in Google Maps" style={{ marginTop: "clamp(40px,5vw,72px)" }}>
      <svg viewBox="0 0 1200 400" role="img" aria-label="Map: the office is in Pinnacle Tower, just north of the Noida to Greater Noida Expressway, near Sector 142 metro station" style={{ fontFamily: "var(--font-instrument), system-ui, sans-serif" }}>
        <rect width="1200" height="400" fill="#E9EEF8" />
        <g fill="#F4F7FD">
          <path d="M610 40l150 39-22 84-150-39z" /><path d="M820 70l120 31-16 62-120-31z" /><path d="M1000 96l150 39-20 76-150-39z" /><path d="M120 300l170 44-12 46-170-44z" /><path d="M360 330l150 39-8 31-150-39z" /><path d="M60 20l200 52-14 54L46 74z" />
        </g>
        <path d="M450 -10C440 120 420 250 400 410" fill="none" stroke="#A9D3F0" strokeWidth="5" />
        <g fill="none" stroke="#fff" strokeLinecap="round">
          <path d="M-20 62L1220 382" strokeWidth="10" />
          <path d="M-20 172L1220 492" strokeWidth="8" />
          <path d="M548 -10C552 80 540 150 528 204" strokeWidth="10" />
          <path d="M700 -10L1220 300" strokeWidth="7" />
          <path d="M960 -10L1220 140" strokeWidth="7" />
          <path d="M770 262l60-150" strokeWidth="7" />
        </g>
        <path d="M-20 117L1220 437" fill="none" stroke="#C3CFEC" strokeWidth="34" />
        <path d="M-20 117L1220 437" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="16 14" />
        <text transform="translate(150 178) rotate(14.5)" fontSize="15" fontWeight="600" fill="#52608F" letterSpacing=".4">Noida to Greater Noida Expressway</text>
        <text x="556" y="118" fontSize="13" fill="#52608F">Advant Navis Business Park</text>
        <g>
          <circle cx="982" cy="376" r="15" fill="#0B1640" />
          <text x="982" y="382" textAnchor="middle" fontSize="16" fontWeight="700" fill="#fff">M</text>
          <text x="1006" y="371" fontSize="15" fontWeight="600" fill="#0B1640">Sector 142</text>
          <text x="1006" y="389" fontSize="13" fill="#52608F">Metro station</text>
        </g>
        <circle className="d-ping" cx="800" cy="232" r="13" fill="#FF5B3A" />
        <g className="d-pin">
          <path d="M800 236c-22-28-34-46-34-64a34 34 0 0 1 68 0c0 18-12 36-34 64z" fill="#FF5B3A" stroke="#0B1640" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="800" cy="172" r="12" fill="#0B1640" />
        </g>
        <text x="848" y="176" fontSize="21" fontWeight="700" fill="#0B1640" style={{ fontFamily: "var(--font-bricolage), system-ui, sans-serif" }}>White Coat Abroad Studies</text>
        <text x="848" y="200" fontSize="15" fill="#3B4775">Pinnacle Tower, Plot No. 8</text>
      </svg>
      <span style={{ position: "absolute", left: "20px", bottom: "20px", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "40px", padding: "0 16px", borderRadius: "999px", background: "#fff", fontSize: "14px", fontWeight: "600", boxShadow: "0 10px 22px -12px rgba(11,22,64,.5)" }}>
        Open in Google Maps
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ width: "16px" }}>
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
      </span>
    </a>
  );
}
