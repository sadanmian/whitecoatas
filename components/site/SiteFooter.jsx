import Image from "next/image";
import Link from "next/link";
import ArrowSwap from "./ArrowSwap";
import { ArrowUpIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { BROCHURE_URL, EMAIL, PHONE_SHORT, PHONE_TEL } from "@/lib/content/site";
import { waLink } from "@/lib/whatsapp";

// Royal footer panel (owner's choice "C · Royal panel", 13 Dec 2026, canvas "Footer
// directions"). It mirrors the hero's inset royal panel so each page opens and closes on it.
// cta={false} drops the "Send your NEET score." row on pages that already end with one
// (the homepage's contact section, the Fergana call-to-action panel).
// credit: the page's photo credit line, if it shows photographs.

const DISPLAY = "var(--font-bricolage), system-ui, sans-serif";
const ICON = "#FF7A5E";

const LINKS = [
  ["Countries", "/#countries"],
  ["Fees", "/#fees"],
  ["What you pay", "/#money"],
  ["Visit us", "/#office"],
  ["Brochure", BROCHURE_URL],
  ["Privacy policy", "/privacy-policy"],
];

export default function SiteFooter({ credit, cta = true }) {
  return (
    <footer className="d-foot" style={{ padding: "clamp(8px,1.2vw,16px)" }}>
      <div style={{ borderRadius: "clamp(20px,2.4vw,32px)", background: "#1B4DBE", color: "#fff", overflow: "hidden" }}>
        <div style={{ maxWidth: "1208px", margin: "0 auto", padding: `${cta ? "clamp(44px,5vw,64px)" : "clamp(36px,4vw,48px)"} clamp(20px,3vw,32px) 28px` }}>

          {cta ? (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px,100%), 1fr))", gap: "32px 64px", alignItems: "end", paddingBottom: "clamp(36px,4vw,52px)" }}>
              <div>
                <LogoTile />
                <h2 style={{ margin: "28px 0 0", fontFamily: DISPLAY, fontSize: "clamp(40px,4.4vw,56px)", fontWeight: "800", lineHeight: "0.98", letterSpacing: "-0.035em" }}>
                  Send your NEET{" "}
                  <span style={{ display: "inline-block", padding: "0 .16em .04em", borderRadius: ".14em", background: "#FF5B3A", color: "#0B1640", transform: "rotate(-2.5deg)" }}>score.</span>
                </h2>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", alignItems: "flex-start" }}>
                <p style={{ margin: "0", maxWidth: "440px", fontSize: "18px", lineHeight: "1.55", color: "#DCE6FF" }}>We reply with a shortlist and the fee sheet for each university on it.</p>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  <a className="d-btn d-foot-btn" href={waLink()} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "54px", padding: "0 24px", borderRadius: "999px", background: "#FF5B3A", color: "#0B1640", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>
                    <WhatsAppIcon />
                    WhatsApp us
                    <ArrowSwap />
                  </a>
                  <a className="d-btn d-foot-btn" href={PHONE_TEL} style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "54px", padding: "0 22px", borderRadius: "999px", border: "1.5px solid rgba(255,255,255,.7)", color: "#fff", fontWeight: "600", fontSize: "16px", textDecoration: "none", fontVariantNumeric: "tabular-nums" }}>
                    <PhoneIcon size={18} />
                    Call {PHONE_SHORT}
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap", paddingBottom: "32px" }}>
              <LogoTile />
              <p style={{ margin: "0", maxWidth: "520px", fontFamily: DISPLAY, fontSize: "clamp(20px,2vw,24px)", fontWeight: "700", lineHeight: "1.25", letterSpacing: "-0.015em" }}>Medical universities in six countries, with the complete fee in writing before you pay.</p>
            </div>
          )}

          <div style={{ paddingTop: "32px", borderTop: "1px solid rgba(255,255,255,.22)", display: "flex", flexWrap: "wrap", gap: "24px 40px", fontSize: "16px", lineHeight: "1.5" }}>
            <div style={{ flex: "1 1 220px", display: "flex", gap: "12px", color: "#DCE6FF" }}>
              <PinIcon color={ICON} style={{ marginTop: "2px" }} />
              <span>Pinnacle Tower, Plot No. 8, Sector 142, Noida 201304</span>
            </div>
            <div style={{ flex: "1 1 200px", display: "flex", gap: "12px", color: "#DCE6FF" }}>
              <ClockIcon color={ICON} style={{ marginTop: "2px" }} />
              <span>Monday to Saturday, 11 AM to 6 PM</span>
            </div>
            <a href={`mailto:${EMAIL}`} style={{ flex: "1 1 300px", display: "flex", gap: "12px", minWidth: "0", fontSize: "15px", overflowWrap: "anywhere", alignSelf: "flex-start" }}>
              <MailIcon color={ICON} style={{ marginTop: "2px" }} />
              {EMAIL}
            </a>
            <nav aria-label="Footer" style={{ flex: "1 1 260px", display: "flex", flexWrap: "wrap", alignContent: "flex-start", gap: "2px 18px", fontWeight: "500" }}>
              {LINKS.map(([label, href]) =>
                href.startsWith("/#") || href.startsWith("/privacy") ? (
                  <Link key={label} href={href} style={{ display: "inline-flex", alignItems: "center", minHeight: "32px" }}>{label}</Link>
                ) : (
                  <a key={label} href={href} style={{ display: "inline-flex", alignItems: "center", minHeight: "32px" }}>{label}</a>
                )
              )}
            </nav>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px", marginTop: "32px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,.22)", fontSize: "13px", lineHeight: "1.6", color: "#DCE6FF" }}>
            <p style={{ margin: "0", maxWidth: "800px" }}>
              © 2026 White Coat Abroad Studies.{credit ? ` ${credit}` : ""}
            </p>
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

// The owner's logo needs a light ground, so on royal it sits on a white tile.
function LogoTile() {
  return (
    <Link href="/" aria-label="White Coat Abroad Studies, home" style={{ width: "88px", height: "88px", borderRadius: "22px", background: "#fff", display: "grid", placeItems: "center" }}>
      <Image src="/logo.png" alt="White Coat Abroad Studies" width={759} height={699} sizes="64px" style={{ width: "64px", height: "auto", display: "block" }} />
    </Link>
  );
}
