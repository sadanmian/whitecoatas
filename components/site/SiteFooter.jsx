import Image from "next/image";
import Link from "next/link";
import { ADDRESS, BROCHURE_URL } from "@/lib/content/site";

// Footer: crest and name, four links, the address line and the page's photo credit line.
// Each reference page has its own credit line (none on the privacy page).
export default function SiteFooter({ credit }) {
  return (
    <footer style={{ maxWidth: "1240px", margin: "0 auto", padding: "36px 24px 44px", display: "flex", flexDirection: "column", gap: "18px", fontSize: "14px", color: "#3B4775" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", color: "#0B1640", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontWeight: "700", fontSize: "17px" }}>
          <Image src="/brand/crest.png" alt="" width={40} height={40} style={{ width: "40px", height: "40px" }} />
          White Coat Abroad Studies
        </div>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
          <Link href="/#fees">Fees</Link>
          <Link href="/#countries">Countries</Link>
          <a href={BROCHURE_URL}>Download the brochure</a>
          <Link href="/privacy-policy">Privacy policy</Link>
        </div>
      </div>
      <p style={{ margin: "0", fontSize: "14px", lineHeight: "1.6" }}>{ADDRESS}</p>
      {credit && <p style={{ margin: "0", maxWidth: "900px", fontSize: "12px", lineHeight: "1.6" }}>{credit}</p>}
    </footer>
  );
}
