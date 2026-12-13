import {
import Odometer from "@/components/site/Odometer";
  FERGANA_GLANCE,
  FERGANA_PACKAGE,
  FERGANA_PACKAGE_TOTAL,
  FERGANA_WHY,
  FERGANA_YEARS,
} from "@/lib/content/fergana";

const DISPLAY = "var(--font-bricolage), system-ui, sans-serif";
const H2 = { margin: "0", fontFamily: DISPLAY, fontSize: "clamp(38px,4.6vw,64px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" };

// "The institute at a glance", "The fee, year by year" with the first-year package table,
// and "Why families choose FMIPH".
export default function FerganaDetails() {
  return (
    <>
      <section id="overview" style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "24px clamp(36px,5vw,88px)" }}>
        <div>
          <div style={{ position: "sticky", top: "108px" }}>
            <h2 style={H2}>The institute at a glance.</h2>
            <p style={{ margin: "22px 0 0", maxWidth: "400px", fontSize: "18px", lineHeight: "1.55", color: "#3B4775" }}>The basics a family asks about first, in one place.</p>
          </div>
        </div>
        <dl style={{ margin: "0", borderBottom: "1px solid #E3E8F3" }}>
          {FERGANA_GLANCE.map(([k, v]) => (
            <div key={k} className="f-row" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.4fr)", gap: "20px", padding: "16px 12px", borderTop: "1px solid #E3E8F3", fontSize: "17px", lineHeight: "1.4" }}>
              <dt style={{ color: "#3B4775" }}>{k}</dt>
              <dd style={{ margin: "0", fontWeight: "600" }}>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="fees" style={{ background: "#F5F7FC", borderTop: "1px solid #E3E8F3", borderBottom: "1px solid #E3E8F3" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "20px 64px", alignItems: "end" }}>
            <h2 style={H2}>The fee, <span className="d-hl">year by year</span>.</h2>
            <p style={{ margin: "0", maxWidth: "520px", fontSize: "17px", lineHeight: "1.6", color: "#3B4775" }}>MBBS fee structure for 2026-27, in US dollars. Hostel and mess are compulsory in the first and second years. From the third year they are optional.</p>
          </div>
          <div style={{ marginTop: "40px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px,100%), 1fr))", gap: "20px", fontVariantNumeric: "tabular-nums" }}>
            {FERGANA_YEARS.map((y) => (
              <div key={y.label} className="f-year d-rise d-spot" style={{ padding: "clamp(26px,3vw,38px)", borderRadius: "28px", ...y.card }}>
                <div style={{ fontSize: "18px", fontWeight: "600" }}>{y.label}</div>
                <div style={{ marginTop: "22px", fontFamily: DISPLAY, fontSize: "clamp(44px,5vw,68px)", fontWeight: "800", letterSpacing: "-0.04em", lineHeight: "0.9" }}><Odometer value={y.total} /></div>
                <dl style={{ margin: "26px 0 0", fontSize: "16px" }}>
                  {y.rows.map(([k, v, nowrap]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: "16px", padding: "12px 0", borderTop: `1px solid ${y.rule}` }}>
                      <dt style={{ color: y.dt }}>{k}</dt>
                      <dd style={{ margin: "0", fontWeight: "600", ...(nowrap ? { whiteSpace: "nowrap" } : null) }}>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "clamp(40px,5vw,72px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "24px clamp(36px,5vw,88px)", alignItems: "start" }}>
            <div>
              <h3 style={{ margin: "0", fontFamily: DISPLAY, fontSize: "clamp(28px,3vw,40px)", fontWeight: "700", letterSpacing: "-0.025em", lineHeight: "1.05" }}>What the first-year package covers.</h3>
              <p style={{ margin: "16px 0 0", maxWidth: "400px", fontSize: "17px", lineHeight: "1.55", color: "#3B4775" }}>The 7,000 USD university package for year one, line by line.</p>
            </div>
            <div style={{ overflowX: "auto", background: "#fff", border: "1px solid #E3E8F3", borderRadius: "20px" }}>
              <table className="f-t" style={{ minWidth: "420px" }}>
                <thead>
                  <tr>
                    <th scope="col" style={{ width: "68%" }}>Particulars</th>
                    <th scope="col" style={{ width: "32%" }}>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {FERGANA_PACKAGE.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th scope="row">{FERGANA_PACKAGE_TOTAL[0]}</th>
                    <td>{FERGANA_PACKAGE_TOTAL[1]}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px" }}>
        <h2 style={{ ...H2, maxWidth: "720px" }}>Why families choose FMIPH.</h2>
        <div style={{ marginTop: "36px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px,100%), 1fr))", gap: "0 40px", borderBottom: "1px solid #E3E8F3" }}>
          {FERGANA_WHY.map((t) => (
            <p key={t} style={{ margin: "0", padding: "16px 0", borderTop: "1px solid #E3E8F3", fontSize: "17px", lineHeight: "1.4", fontWeight: "500", color: "#0B1640" }}>{t}</p>
          ))}
        </div>
      </section>
    </>
  );
}
