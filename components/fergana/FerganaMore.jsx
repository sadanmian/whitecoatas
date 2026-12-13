import {
  FERGANA_CAREERS,
  FERGANA_DOCUMENTS,
  FERGANA_ELIGIBILITY,
  FERGANA_FACILITIES,
} from "@/lib/content/fergana";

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

// "On campus" chips, "Who can apply" and "Documents to bring", and "After the degree".
// The page's royal call to action ("Admissions open for 2026-27.") lives in the footer
// panel, so the page ends on one royal panel instead of two.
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

    </>
  );
}
