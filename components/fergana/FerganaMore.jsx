import Button from "@/components/site/Button";
import {
  FERGANA_CAREERS,
  FERGANA_DOCUMENTS,
  FERGANA_ELIGIBILITY,
  FERGANA_FACILITIES,
} from "@/lib/content/fergana";
import { PHONE_SHORT, PHONE_TEL } from "@/lib/content/site";
import { WA_MESSAGES, waLink } from "@/lib/whatsapp";

const DISPLAY = "var(--font-bricolage), system-ui, sans-serif";
const H2 = { margin: "0", fontFamily: DISPLAY, fontSize: "clamp(38px,4.6vw,64px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" };
const CARD_H2 = { margin: "0", fontFamily: DISPLAY, fontSize: "clamp(28px,3vw,40px)", fontWeight: "700", letterSpacing: "-0.025em", lineHeight: "1.05" };
const LI = { padding: "14px 0", borderTop: "1px solid #E3E8F3", fontSize: "17px", lineHeight: "1.4" };

function ListCard({ title, items }) {
  return (
    <div className="d-rise" style={{ padding: "clamp(26px,3vw,40px)", borderRadius: "28px", background: "#fff", border: "1px solid #E3E8F3" }}>
      <h2 style={CARD_H2}>{title}</h2>
      <ul style={{ margin: "22px 0 0", padding: "0", listStyle: "none", borderBottom: "1px solid #E3E8F3" }}>
        {items.map((t) => (
          <li key={t} style={LI}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

// "On campus" chips, "Who can apply" and "Documents to bring", "After the degree", and the
// royal call-to-action panel.
export default function FerganaMore() {
  return (
    <>
      <section style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "24px clamp(36px,5vw,88px)", alignItems: "start" }}>
          <h2 style={H2}>On campus.</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {FERGANA_FACILITIES.map((t) => (
              <span key={t} className="f-chip">{t}</span>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#F5F7FC", borderTop: "1px solid #E3E8F3", borderBottom: "1px solid #E3E8F3" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px,100%), 1fr))", gap: "20px" }}>
          <ListCard title="Who can apply." items={FERGANA_ELIGIBILITY} />
          <ListCard title="Documents to bring." items={FERGANA_DOCUMENTS} />
        </div>
      </section>

      <section style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "24px clamp(36px,5vw,88px)" }}>
        <div>
          <h2 style={H2}>After the degree.</h2>
          <p style={{ margin: "22px 0 0", maxWidth: "400px", fontSize: "18px", lineHeight: "1.55", color: "#3B4775" }}>After completing MBBS from FMIPH, graduates can pursue:</p>
        </div>
        <div style={{ borderBottom: "1px solid #E3E8F3" }}>
          {FERGANA_CAREERS.map((t) => (
            <p key={t} style={{ margin: "0", padding: "16px 0", borderTop: "1px solid #E3E8F3", fontSize: "clamp(19px,1.8vw,23px)", lineHeight: "1.4", fontWeight: "500", color: "#0B1640" }}>{t}</p>
          ))}
        </div>
      </section>

      <section id="contact" style={{ padding: "0 clamp(8px,1.2vw,16px) clamp(8px,1.2vw,16px)" }}>
        <div style={{ borderRadius: "clamp(20px,2.4vw,32px)", background: "#1B4DBE", color: "#fff" }}>
          <div style={{ maxWidth: "1208px", margin: "0 auto", padding: "clamp(48px,6vw,88px) clamp(20px,3vw,32px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "32px", alignItems: "end" }}>
            <div>
              <h2 style={{ margin: "0", fontFamily: DISPLAY, fontSize: "clamp(42px,5.4vw,72px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" }}>Admissions open for 2026-27.</h2>
              <p style={{ margin: "20px 0 0", maxWidth: "460px", fontSize: "19px", lineHeight: "1.5", color: "#DCE6FF" }}>Send your NEET score. We reply with the Fergana fee sheet and the next steps.</p>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Button href={waLink(WA_MESSAGES.fergana)} external arrow style={{ minHeight: "56px", padding: "0 28px", fontSize: "18px" }}>Ask about Fergana</Button>
              <a className="d-btn" href={PHONE_TEL} style={{ display: "inline-flex", alignItems: "center", minHeight: "56px", padding: "0 26px", borderRadius: "999px", border: "1.5px solid rgba(255,255,255,.7)", color: "#fff", fontWeight: "600", fontSize: "18px", textDecoration: "none", fontVariantNumeric: "tabular-nums" }}>Call {PHONE_SHORT}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
