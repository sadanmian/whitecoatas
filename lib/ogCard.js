import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

// The card shown when a page link is shared on WhatsApp and elsewhere: a royal panel with the
// logo, a headline (one word can sit on the coral tag, as in the hero) and a line under it.
// Rendered once at build time. The site font comes from Google Fonts; if it can't be fetched
// the card still renders in the default font, so the build never fails on it.

export const OG_SIZE = { width: 1200, height: 630 };

async function bricolage(weight, text) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@96,${weight}&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export async function ogCard({ before, tag, after, line, fontSize = 92 }) {
  const headline = [before, tag, after].filter(Boolean).join(" ");
  const [logo, bold, medium] = await Promise.all([
    readFile(path.join(process.cwd(), "public", "logo.png")),
    bricolage(800, headline),
    bricolage(500, `${line} whitecoatas.in`),
  ]);
  const fonts = [
    bold && { name: "Bricolage", data: bold, weight: 800, style: "normal" },
    medium && { name: "Bricolage", data: medium, weight: 500, style: "normal" },
  ].filter(Boolean);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: "#1B4DBE", color: "#fff", fontFamily: "Bricolage" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", padding: "10px 16px", borderRadius: "20px", background: "#fff" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`data:image/png;base64,${logo.toString("base64")}`} width={104} height={96} alt="" />
          </div>
          <div style={{ display: "flex", fontSize: "30px", fontWeight: 500, color: "#DCE6FF" }}>whitecoatas.in</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", fontSize: `${fontSize}px`, fontWeight: 800, letterSpacing: `${-fontSize / 30}px`, lineHeight: 1.02, maxWidth: "1000px" }}>
            {before && <span style={{ marginRight: "22px" }}>{before}</span>}
            {tag && <span style={{ marginRight: "22px", padding: "0 18px 6px", borderRadius: "14px", background: "#FF5B3A", color: "#0B1640", transform: "rotate(-2.5deg)" }}>{tag}</span>}
            {after && <span>{after}</span>}
          </div>
          <div style={{ display: "flex", marginTop: "28px", fontSize: "34px", fontWeight: 500, lineHeight: 1.3, color: "#DCE6FF", maxWidth: "940px" }}>{line}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: fonts.length ? fonts : undefined },
  );
}
