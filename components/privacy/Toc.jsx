import { PRIVACY_SECTIONS } from "@/lib/content/privacy";

// "On this page". Each link reads the named view timeline of its section (--s1, --s2, ...),
// so with scroll-driven animations the section in view is highlighted (.p-toc / p-lit).
export default function Toc({ sections = PRIVACY_SECTIONS }) {
  return (
    <nav className="p-nav" aria-label="On this page" style={{ flex: "1 1 220px", maxWidth: "280px", position: "sticky", top: "104px" }}>
      <p style={{ margin: "0 0 12px", fontSize: "13px", fontWeight: "600", color: "#3B4775" }}>On this page</p>
      {sections.map((s, i) => (
        <a key={s.title} className="p-toc" href={`#p${i + 1}`} style={{ animationTimeline: `--s${i + 1}` }}>
          {s.title}
        </a>
      ))}
    </nav>
  );
}
