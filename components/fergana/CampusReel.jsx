"use client";

import Image from "next/image";
import { useRef } from "react";
import useNear from "@/lib/useNear";
import { FERGANA_CAMPUS } from "@/lib/content/fergana";

// "The campus" (navy). With scroll-driven animations the section is 260vh tall, the inner
// block pins and the six photos slide sideways (.f-reel / .f-pin / .f-track). Without them
// it is a normal row that scrolls sideways by hand. The photos load eagerly, as in the
// reference: lazy loading left cards blank as they slid in from off screen. They mount
// once the section is within a screen of the viewport, so they are not part of page load.
export default function CampusReel() {
  const ref = useRef(null);
  const near = useNear(ref, "100% 0px");
  return (
    <section ref={ref} className="f-reel" style={{ background: "#0B1640", color: "#fff" }}>
      <div className="f-pin">
        <div style={{ maxWidth: "1240px", width: "100%", margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
          <h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(38px,4.6vw,64px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" }}>The campus.</h2>
          <p style={{ margin: "0", maxWidth: "480px", fontSize: "17px", lineHeight: "1.55", color: "#C9D3F2" }}>Students at FMIPH have modern accommodation, Indian food, sports facilities and academic support, with a focus on practical learning and clinical exposure.</p>
        </div>
        <div className="f-track" style={{ marginTop: "40px" }}>
          {FERGANA_CAMPUS.map((c) => (
            <figure key={c.src} className="f-card">
              <div className="d-fig" style={{ aspectRatio: "3 / 2", borderRadius: "22px" }}>
                {near && <Image src={c.src} alt={c.alt} width={c.w} height={c.h} sizes="(max-width: 778px) 280px, (max-width: 1444px) 36vw, 520px" loading="eager" />}
              </div>
              <figcaption style={{ padding: "14px 4px 0", fontSize: "16px", fontWeight: "600", color: "#fff" }}>{c.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
