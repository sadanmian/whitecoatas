import PhotoPrint from "@/components/site/PhotoPrint";

// Navy section: heading, four statements whose top rules draw in (.d-line), and three
// prints of the owner's events that rise in (.d-rise).
const LINES = [
  "Counsellors who are doctors, or who studied MBBS abroad themselves.",
  "An authorised admission partner of the universities we send you to.",
  "Our own team in the country, there after you land.",
  "The full fee in writing. No hidden charges, no donation.",
];

export default function Commitments() {
  return (
    <section style={{ background: "#0B1640", color: "#fff" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "clamp(36px,5vw,88px)", alignItems: "start" }}>
        <div>
          <h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(40px,5vw,68px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" }}>Who picks up when you call.</h2>
          <div style={{ marginTop: "36px", display: "flex", flexDirection: "column" }}>
            {LINES.map((t, i) => (
              <p key={t} className="d-line" style={{ margin: "0", padding: "20px 0", ...(i === LINES.length - 1 ? { borderBottom: "1px solid #2B3970" } : null), fontSize: "18px", lineHeight: "1.5", color: "#E4E9F8" }}>{t}</p>
            ))}
          </div>
        </div>
        <div style={{ position: "relative", width: "100%", maxWidth: "500px", aspectRatio: "1 / 1.2", justifySelf: "center" }}>
          <PhotoPrint className="d-rise" style={{ left: "0", top: "0", width: "50%", aspectRatio: "3 / 4", transform: "rotate(-4deg)" }} un="4deg" src="/photos/meeting-kazakhstan-delegation.jpg" width={1050} height={1400} sizes="(max-width: 600px) 50vw, 250px" alt="Our team at a table with a Kazakhstan university delegation, the Kazakhstan and India flags between them" tag="Kazakhstan university delegation" tagStyle={{ left: "14px", top: "-15px", transform: "rotate(-2deg)" }} />
          <PhotoPrint className="d-rise" style={{ right: "0", top: "7%", width: "48%", aspectRatio: "3 / 4", transform: "rotate(3deg)" }} un="-3deg" src="/photos/event-tajik-national-university.jpg" width={1050} height={1400} sizes="(max-width: 600px) 48vw, 240px" alt="A bouquet handed over at our event with Tajik National University, in front of the university's banners" tag="With Tajik National University" tagStyle={{ right: "14px", top: "-15px", transform: "rotate(2deg)" }} />
          <PhotoPrint className="d-rise" style={{ left: "25%", bottom: "0", width: "50%", aspectRatio: "4 / 5", transform: "rotate(-2deg)" }} un="2deg" src="/photos/airport-diaries-skma.jpg" width={1120} height={1400} sizes="(max-width: 600px) 50vw, 250px" alt="Our Airport Diaries poster: students at the airport with Kazakhstan flags, leaving for South Kazakhstan Medical Academy in Shymkent" tag="A batch leaving for SKMA, Shymkent" tagClassName="d-tag-flip" tagStyle={{ left: "14px", bottom: "-15px", transform: "rotate(2deg)" }} />
        </div>
      </div>
    </section>
  );
}
