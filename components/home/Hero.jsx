import Button from "@/components/site/Button";
import PhotoPrint from "@/components/site/PhotoPrint";
import { WA_MESSAGES, waLink } from "@/lib/whatsapp";

// Royal hero panel. Words rise in one by one, "still" stamps in at 0.55s, the three prints
// are dealt in and drift at three speeds as the hero leaves (.d-p1 to .d-p3), and the panel
// recedes as it scrolls away (.d-hero).
export default function Hero() {
  return (
    <div style={{ padding: "clamp(8px,1.2vw,16px)" }}>
      <section className="d-hero d-tex" style={{ borderRadius: "clamp(20px,2.4vw,32px)", background: "#1B4DBE", color: "#fff", overflow: "hidden" }}>
        <div style={{ maxWidth: "1208px", margin: "0 auto", padding: "clamp(40px,5.5vw,80px) clamp(20px,3vw,32px) clamp(56px,7vw,104px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(430px,100%), 1fr))", gap: "clamp(40px,5vw,72px)", alignItems: "center" }}>
          <div>
            <h1 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(52px,7vw,92px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.97" }}>
              <span className="d-w"><span>You&apos;re</span></span>{" "}
              <span className="d-still" style={{ display: "inline-block", padding: "0 .16em .04em", borderRadius: ".14em", background: "#FF5B3A", color: "#0B1640", transform: "rotate(-2.5deg)" }}>still</span>{" "}
              <span className="d-w"><span style={{ animationDelay: ".08s" }}>becoming</span></span>{" "}
              <span className="d-w"><span style={{ animationDelay: ".15s" }}>a</span></span>{" "}
              <span className="d-w"><span style={{ animationDelay: ".22s" }}>doctor.</span></span>
            </h1>
            <p className="d-in1 d-d3" style={{ margin: "28px 0 0", maxWidth: "520px", fontSize: "clamp(18px,1.6vw,20px)", lineHeight: "1.55", color: "#DCE6FF", textWrap: "pretty" }}>A NEET rank can close a government college. It can&apos;t close medicine. Medical universities in six countries, with the complete fee in writing before you pay.</p>
            <div className="d-in1 d-d4" style={{ marginTop: "34px", display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
              <Button href={waLink(WA_MESSAGES.neet)} external arrow className="d-mag" style={{ minHeight: "56px", padding: "0 28px", fontSize: "18px" }}>Send your NEET score</Button>
              <a href="#fees" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", color: "#fff", fontSize: "18px", fontWeight: "500", textUnderlineOffset: "6px" }}>Read every fee</a>
            </div>
          </div>
          <div className="d-collage" style={{ position: "relative", width: "100%", maxWidth: "560px", aspectRatio: "1 / 1", justifySelf: "center" }}>
            <PhotoPrint className="d-in1 d-d1 d-p1" style={{ left: "18%", top: "0", width: "60%", aspectRatio: "4 / 5", transform: "rotate(4deg)" }} un="-4deg" src="/photos/bishkek.webp" width={1800} height={1350} sizes="(max-width: 600px) 60vw, 340px" priority alt="Bishkek under snow-covered mountains" tag="Bishkek" tagStyle={{ right: "18px", top: "-15px", transform: "rotate(3deg)" }} />
            <PhotoPrint className="d-in1 d-d2 d-p2" style={{ left: "0", bottom: "3%", width: "50%", aspectRatio: "1 / 1", transform: "rotate(-6deg)" }} un="6deg" src="/photos/tbilisi.webp" width={1800} height={1350} sizes="(max-width: 600px) 50vw, 280px" priority alt="Old Tbilisi above the river" tag="Tbilisi" tagStyle={{ left: "18px", top: "-15px", transform: "rotate(-3deg)" }} />
            <PhotoPrint className="d-in1 d-d3 d-p3" style={{ right: "0", bottom: "9%", width: "46%", aspectRatio: "4 / 5", transform: "rotate(3deg)" }} un="-3deg" src="/photos/ufa.webp" width={1800} height={1004} sizes="(max-width: 600px) 46vw, 260px" priority alt="Bashkir State Medical University in Ufa" tag="Ufa" tagStyle={{ right: "18px", bottom: "-15px", transform: "rotate(3deg)" }} />
          </div>
        </div>
      </section>
    </div>
  );
}
