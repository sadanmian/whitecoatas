import { PAYMENTS, PAYMENT_STEPS } from "@/lib/content/payments";
import Odometer from "@/components/site/Odometer";

// #money. The left column sticks at 108px with the heading and the five-item tracker
// (.d-spy). The five cards each stick 16px lower than the last so they stack; with
// scroll-driven animations a covered card sinks (.d-pay) and the tracker follows (.d-stage).
export default function Payments() {
  return (
    <section id="money">
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px" }}>
        <div className="d-stage" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px,100%), 1fr))", gap: "clamp(32px,5vw,80px)" }}>
          <div>
            <div style={{ position: "sticky", top: "108px" }}>
              <h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(40px,5vw,68px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" }}>The money, <span className="d-hl">straight</span>.</h2>
              <p style={{ margin: "22px 0 0", maxWidth: "400px", fontSize: "18px", lineHeight: "1.55", color: "#3B4775" }}>Five payments, in this order. You see each one in writing before you make it.</p>
              <ol className="d-spy" style={{ margin: "34px 0 0", padding: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px", fontWeight: "600", color: "#0B1640" }}>
                {PAYMENT_STEPS.map((s) => (
                  <li key={s}><i></i>{s}</li>
                ))}
              </ol>
            </div>
          </div>
          <div>
            {PAYMENTS.map((p) => (
              <div key={p.title} className="d-pay d-spot" style={p.style}>
                <div style={{ fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(46px,6vw,80px)", fontWeight: "800", letterSpacing: "-0.04em", lineHeight: "0.9" }}><Odometer value={p.amount} /></div>
                <div>
                  <div style={{ fontSize: "20px", fontWeight: "600" }}>{p.title}</div>
                  <p style={{ margin: "6px 0 0", maxWidth: "440px", fontSize: "16px", lineHeight: "1.5", color: p.bodyColor }}>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
