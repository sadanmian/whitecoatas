import Image from "next/image";
import Link from "next/link";
import ArrowSwap from "./ArrowSwap";
import CookieSettingsLink from "./CookieSettingsLink";
import { ArrowUpIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { BROCHURE_URL, EMAIL, MAPS_DIRECTIONS_URL, PHONE_DISPLAY, PHONE_SHORT, PHONE_TEL, WHATSAPP_DISPLAY } from "@/lib/content/site";
import { waLink } from "@/lib/whatsapp";

// Royal footer panel (owner's choice "C · Royal panel", 13 Dec 2026). It mirrors the hero's
// inset royal panel so each page opens and closes on it.
//   cta: undefined → the "Send your NEET score." row; false → no row (the homepage already
//        ends with that section); an object → that page's own row (Fergana's admissions call).
//   credit: the page's photo credit line, if it shows photographs.

const DISPLAY = "var(--font-bricolage), system-ui, sans-serif";
const ICON = "#FF7A5E";

const NEET_CTA = {
  title: (
    <>
      Send your NEET{" "}
      <span style={{ display: "inline-block", padding: "0 .16em .04em", borderRadius: ".14em", background: "#FF5B3A", color: "#0B1640", transform: "rotate(-2.5deg)" }}>score.</span>
    </>
  ),
  body: "We reply with a shortlist and the fee sheet for each university on it.",
  label: "WhatsApp us",
  href: waLink(),
};

const EXPLORE = [
  ["Countries", "/#countries"],
  ["Fees", "/#fees"],
  ["What you pay", "/#money"],
  ["Fergana Medical Institute", "/universities/fergana-medical-institute"],
  ["Download the brochure", BROCHURE_URL, true],
  ["Privacy policy", "/privacy-policy"],
  // A full page load on purpose: Redacto fills the cookie list only on a fresh load, not
  // after a client-side page change.
  ["Cookie policy", "/cookie-policy", true],
  // Opens the Redacto preference center (the banner is set to "Footer link only", so this
  // link is how visitors change or withdraw consent; pages without it get Redacto's icon).
  ["Cookie settings", "#", "cookie"],
];

const ROW = { display: "flex", gap: "12px", alignItems: "flex-start" };

export default function SiteFooter({ credit, cta }) {
  const row = cta === false ? null : cta || NEET_CTA;
  return (
    <footer className="d-foot" style={{ padding: "clamp(8px,1.2vw,16px)" }}>
      <div style={{ borderRadius: "clamp(20px,2.4vw,32px)", background: "#1B4DBE", color: "#fff", overflow: "hidden" }}>
        <div style={{ maxWidth: "1208px", margin: "0 auto", padding: "clamp(44px,5vw,64px) clamp(20px,3vw,32px) 24px" }}>

          {row && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "28px 64px", alignItems: "end", paddingBottom: "clamp(36px,4vw,52px)", marginBottom: "clamp(36px,4vw,52px)", borderBottom: "1px solid rgba(255,255,255,.22)" }}>
              <h2 style={{ margin: "0", fontFamily: DISPLAY, fontSize: "clamp(40px,4.6vw,60px)", fontWeight: "800", lineHeight: "0.98", letterSpacing: "-0.035em", textWrap: "balance" }}>{row.title}</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px", alignItems: "flex-start" }}>
                <p style={{ margin: "0", maxWidth: "460px", fontSize: "18px", lineHeight: "1.55", color: "#DCE6FF" }}>{row.body}</p>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <a className="d-btn d-foot-btn d-mag" href={row.href} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "54px", padding: "0 24px", borderRadius: "999px", background: "#FF5B3A", color: "#0B1640", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>
                    <WhatsAppIcon />
                    {row.label}
                    <ArrowSwap />
                  </a>
                  <a className="d-btn d-foot-btn" href={PHONE_TEL} style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "54px", padding: "0 22px", borderRadius: "999px", border: "1.5px solid rgba(255,255,255,.7)", color: "#fff", fontWeight: "600", fontSize: "16px", textDecoration: "none", fontVariantNumeric: "tabular-nums" }}>
                    <PhoneIcon size={18} />
                    Call {PHONE_SHORT}
                  </a>
                </div>
              </div>
            </div>
          )}

          <div className="d-foot-grid">
            <div>
              <Link href="/" aria-label="White Coat Abroad Studies, home" style={{ width: "88px", height: "88px", borderRadius: "22px", background: "#fff", display: "grid", placeItems: "center" }}>
                <Image src="/logo.png" alt="White Coat Abroad Studies" width={759} height={699} sizes="64px" style={{ width: "64px", height: "auto", display: "block" }} />
              </Link>
              <p style={{ margin: "20px 0 0", maxWidth: "320px", fontSize: "16px", lineHeight: "1.55", color: "#DCE6FF" }}>Medical universities in six countries, with the complete fee in writing before you pay.</p>
            </div>

            <div>
              <p className="d-foot-h">Visit us</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px", lineHeight: "1.5", color: "#DCE6FF" }}>
                <div style={ROW}><PinIcon size={18} color={ICON} style={{ marginTop: "2px" }} /><span>Pinnacle Tower, Plot No. 8, near Advant Navis Business Park, Sector 142, Noida 201304</span></div>
                <div style={ROW}><ClockIcon size={18} color={ICON} style={{ marginTop: "2px" }} /><span>Monday to Saturday, 11 AM to 6 PM. Sunday closed.</span></div>
              </div>
              <a href={MAPS_DIRECTIONS_URL} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginTop: "10px", minHeight: "40px", fontSize: "15px", fontWeight: "600" }}>
                Get directions
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
              </a>
            </div>

            <div>
              <p className="d-foot-h">Talk to us</p>
              <div style={{ display: "flex", flexDirection: "column", fontSize: "15px", lineHeight: "1.4" }}>
                <a href={PHONE_TEL} style={{ ...ROW, alignItems: "center", minHeight: "40px", fontVariantNumeric: "tabular-nums" }}><PhoneIcon size={18} color={ICON} />{PHONE_DISPLAY}</a>
                <a href={waLink()} target="_blank" rel="noopener" style={{ ...ROW, alignItems: "center", minHeight: "40px", fontVariantNumeric: "tabular-nums" }}><WhatsAppIcon size={18} color={ICON} />{WHATSAPP_DISPLAY}</a>
                <a href={`mailto:${EMAIL}`} style={{ ...ROW, alignItems: "center", minHeight: "40px", minWidth: "0", overflowWrap: "anywhere" }}><MailIcon size={18} color={ICON} />{EMAIL}</a>
              </div>
            </div>

            <nav aria-label="Footer">
              <p className="d-foot-h">Explore</p>
              <div className="d-foot-links" style={{ fontSize: "15px" }}>
                {EXPLORE.map(([label, href, plain]) =>
                  plain === "cookie" ? (
                    <CookieSettingsLink key={label} style={{ display: "flex", alignItems: "center", minHeight: "36px" }}>{label}</CookieSettingsLink>
                  ) : plain ? (
                    <a key={label} href={href} style={{ display: "flex", alignItems: "center", minHeight: "36px" }}>{label}</a>
                  ) : (
                    <Link key={label} href={href} style={{ display: "flex", alignItems: "center", minHeight: "36px" }}>{label}</Link>
                  )
                )}
              </div>
            </nav>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px 24px", marginTop: "clamp(36px,4vw,48px)", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,.22)", fontSize: "13px", lineHeight: "1.6", color: "#DCE6FF" }}>
            <p style={{ margin: "0", maxWidth: "820px" }}>© 2026 White Coat Abroad Studies.{credit ? ` ${credit}` : ""}</p>
            <a className="d-foot-top" href="#top" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 16px", borderRadius: "999px", border: "1px solid rgba(255,255,255,.4)", fontWeight: "600", fontSize: "14px" }}>
              Back to top
              <ArrowUpIcon size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
