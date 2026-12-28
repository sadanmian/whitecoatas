import { PRIVACY_SECTIONS } from "@/lib/content/privacy";
import { ADDRESS, DOMAIN, EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_DISPLAY } from "@/lib/content/site";
import { waLink } from "@/lib/whatsapp";
import CookieDeclaration from "./CookieDeclaration";
import CookieSettingsLink from "@/components/site/CookieSettingsLink";

const P = { margin: "14px 0 0", fontSize: "18px", lineHeight: "1.65", color: "#2C3766" };
const UL = { margin: "14px 0 0", padding: "0", listStyle: "none", fontSize: "18px", lineHeight: "1.5", color: "#2C3766" };

// A policy's sections (the privacy policy's by default). Each owns a named view timeline
// (--s1, --s2, ...) that the "On this page" list reads. A block is { p }, { ul },
// { declaration } (Redacto's live cookie list) or { settings } (opens Cookie settings);
// p and list items may be text or JSX.
export default function PolicySections({ sections = PRIVACY_SECTIONS }) {
  return (
    <div style={{ flex: "999 1 520px", minWidth: "0", maxWidth: "720px" }}>
      {sections.map((s, i) => {
        const n = i + 1;
        const last = n === sections.length;
        return (
          <section key={s.title} id={`p${n}`} className="p-sec" style={{ padding: last ? "36px 0 0" : "36px 0", borderTop: "1px solid #E3E8F3", viewTimeline: `--s${n} block` }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(26px,2.6vw,34px)", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.1" }}>
              <span style={{ color: "#7C89B4", fontVariantNumeric: "tabular-nums" }}>{n}.</span> {s.title}
            </h2>
            {s.blocks.map((b, j) =>
              b.ul ? (
                <ul key={j} className="p-ul" style={UL}>
                  {b.ul.map((li, k) => (
                    <li key={k}>{li}</li>
                  ))}
                </ul>
              ) : b.declaration ? (
                <CookieDeclaration key={j} />
              ) : b.settings ? (
                <CookieSettingsLink key={j} className="d-btn" style={{ marginTop: "20px", display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 24px", borderRadius: "999px", background: "#1B4DBE", color: "#fff", fontSize: "16px", fontWeight: "600", textDecoration: "none" }}>
                  {b.settings}
                </CookieSettingsLink>
              ) : (
                <p key={j} style={P}>{b.p}</p>
              )
            )}
            {s.contact && (
              <div className="p-card" style={{ marginTop: "22px", padding: "clamp(24px,3vw,36px)", borderRadius: "28px", background: "#F5F7FC", border: "1px solid #E3E8F3", display: "flex", flexDirection: "column", gap: "10px", fontSize: "17px", lineHeight: "1.5" }}>
                <div style={{ fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "22px", fontWeight: "700", letterSpacing: "-0.01em" }}>White Coat Abroad Studies</div>
                <a href={PHONE_TEL} style={{ fontVariantNumeric: "tabular-nums" }}>Call {PHONE_DISPLAY}</a>
                <a href={waLink()} target="_blank" rel="noopener" style={{ fontVariantNumeric: "tabular-nums" }}>WhatsApp {WHATSAPP_DISPLAY}</a>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <a href={DOMAIN}>whitecoatas.in</a>
                <span style={{ color: "#3B4775" }}>{ADDRESS}</span>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
