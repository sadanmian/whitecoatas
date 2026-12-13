import Image from "next/image";
import Link from "next/link";
import Button from "@/components/site/Button";
import PhotoPrint from "@/components/site/PhotoPrint";
import { FERGANA_FACTS } from "@/lib/content/fergana";
import { WA_MESSAGES, waLink } from "@/lib/whatsapp";

const DISPLAY = "var(--font-bricolage), system-ui, sans-serif";

// Royal hero with the back link, the name with "Fergana" on the coral block, two prints and
// the round seal; then the facts strip.
export default function FerganaHero() {
  return (
    <>
      <div style={{ padding: "clamp(8px,1.2vw,16px)" }}>
        <section className="d-hero" style={{ borderRadius: "clamp(20px,2.4vw,32px)", background: "#1B4DBE", color: "#fff", overflow: "hidden" }}>
          <div style={{ maxWidth: "1208px", margin: "0 auto", padding: "clamp(28px,3.5vw,48px) clamp(20px,3vw,32px) clamp(56px,7vw,96px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(430px,100%), 1fr))", gap: "clamp(40px,5vw,72px)", alignItems: "center" }}>
            <div>
              <Link className="d-in1" href="/#countries" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", color: "#DCE6FF", fontSize: "15px", fontWeight: "500", textDecoration: "none" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
                All six countries
              </Link>
              <h1 style={{ margin: "14px 0 0", fontFamily: DISPLAY, fontSize: "clamp(42px,5.4vw,72px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "1" }}>
                <span className="d-still" style={{ display: "inline-block", padding: "0 .16em .04em", borderRadius: ".14em", background: "#FF5B3A", color: "#0B1640", transform: "rotate(-2.5deg)" }}>Fergana</span>{" "}
                <span className="d-w"><span>Medical</span></span>{" "}
                <span className="d-w"><span style={{ animationDelay: ".07s" }}>Institute</span></span>{" "}
                <span className="d-w"><span style={{ animationDelay: ".14s" }}>of</span></span>{" "}
                <span className="d-w"><span style={{ animationDelay: ".2s" }}>Public</span></span>{" "}
                <span className="d-w"><span style={{ animationDelay: ".26s" }}>Health</span></span>
              </h1>
              <p className="d-in1 d-d3" style={{ margin: "26px 0 0", maxWidth: "520px", fontSize: "clamp(18px,1.6vw,20px)", lineHeight: "1.55", color: "#DCE6FF", textWrap: "pretty" }}>A government medical institute in Fergana City, Uzbekistan. MBBS / MD (General Medicine), taught in English, six years including the internship.</p>
              <div className="d-in1 d-d4" style={{ marginTop: "32px", display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
                <Button href={waLink(WA_MESSAGES.fergana)} external arrow className="d-mag" style={{ minHeight: "56px", padding: "0 28px", fontSize: "18px" }}>Ask about Fergana</Button>
                <a href="#fees" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", color: "#fff", fontSize: "18px", fontWeight: "500", textUnderlineOffset: "6px" }}>See the fees</a>
              </div>
            </div>
            <div className="d-collage" style={{ position: "relative", width: "100%", maxWidth: "560px", aspectRatio: "1 / 1", justifySelf: "center" }}>
              <PhotoPrint className="d-in1 d-d1 d-p1 d-vt-fergana" style={{ left: "20%", top: "0", width: "58%", aspectRatio: "4 / 5", transform: "rotate(3deg)" }} un="-3deg" src="/images/fmiph/campus-front.png" width={768} height={1024} sizes="(max-width: 600px) 58vw, 330px" priority alt="Front of the Fergana Medical Institute of Public Health building" tag="Campus front" tagStyle={{ right: "18px", top: "-15px", transform: "rotate(3deg)" }} />
              <PhotoPrint className="d-in1 d-d2 d-p2" style={{ left: "0", bottom: "2%", width: "56%", aspectRatio: "4 / 3", transform: "rotate(-5deg)" }} un="5deg" src="/images/fmiph/classroom.png" width={1024} height={768} sizes="(max-width: 600px) 56vw, 320px" priority alt="Medical students in a classroom at the institute" tag="A classroom" tagStyle={{ left: "18px", bottom: "-15px", transform: "rotate(-2deg)" }} />
              <div className="f-seal d-pop d-d4 d-p3" style={{ right: "1%", bottom: "12%", width: "27%", aspectRatio: "1 / 1", transform: "rotate(6deg)" }}>
                <Image src="/images/fmiph/fmiph-logo.png" alt="Seal of the Fergana Medical Institute of Public Health" width={1024} height={1024} sizes="160px" priority style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
          </div>
        </section>
      </div>

      <section style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(28px,3.5vw,48px) 24px 0" }}>
        <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px,100%), 1fr))", gap: "20px 40px", paddingBottom: "clamp(28px,3.5vw,48px)", borderBottom: "1px solid #E3E8F3" }}>
          {FERGANA_FACTS.map(([k, v]) => (
            <div key={k}>
              <dt style={{ fontSize: "14px", color: "#3B4775" }}>{k}</dt>
              <dd style={{ margin: "6px 0 0", fontFamily: DISPLAY, fontSize: "22px", fontWeight: "600", letterSpacing: "-0.01em", lineHeight: "1.2" }}>{v}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
