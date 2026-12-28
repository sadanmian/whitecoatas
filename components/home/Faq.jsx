"use client";

import { useState } from "react";
import { FAQ } from "@/lib/content/faq";

// #questions. Four questions, the first one open. One open at a time.
export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="questions" style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "24px clamp(36px,5vw,88px)" }}>
      <h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(40px,5vw,68px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" }}>Asked most.</h2>
      <div style={{ borderTop: "1px solid #0B1640" }}>
        {FAQ.map(([q, a], i) => {
          const on = i === open;
          return (
            <div key={q} className={`d-item${on ? " on" : ""}`} style={{ borderBottom: "1px solid #DDE3F2" }}>
              <button type="button" className="d-q" aria-expanded={on} aria-controls={`faq-${i}`} onClick={() => setOpen(on ? -1 : i)}>
                {q}
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
              <div className="d-a" id={`faq-${i}`}>
                <div>
                  <p style={{ margin: "0", padding: "0 48px 24px 0", maxWidth: "560px", fontSize: "17px", lineHeight: "1.6", color: "#3B4775" }}>{a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
