// Four definition pairs over one rule.
const FACTS = [
  ["Countries", "Six, with sixteen universities in Russia"],
  ["Course", "Six years, with the internship"],
  ["Fees", "In writing, before any payment"],
  ["Office", "Sector 142, Noida"],
];

export default function FactsStrip() {
  return (
    <section style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(28px,3.5vw,48px) 24px 0" }}>
      <dl style={{ margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px,100%), 1fr))", gap: "20px 40px", paddingBottom: "clamp(28px,3.5vw,48px)", borderBottom: "1px solid #E3E8F3" }}>
        {FACTS.map(([k, v]) => (
          <div key={k}>
            <dt style={{ fontSize: "14px", color: "#3B4775" }}>{k}</dt>
            <dd style={{ margin: "6px 0 0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "22px", fontWeight: "600", letterSpacing: "-0.01em", lineHeight: "1.2" }}>{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
