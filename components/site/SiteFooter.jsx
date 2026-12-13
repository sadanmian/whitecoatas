import Image from "next/image";
import Link from "next/link";
import { ADDRESS, BROCHURE_URL } from "@/lib/content/site";

// Footer: the owner's logo, four links, the address line and the page's photo credit line.
// Each reference page has its own credit line (none on the privacy page).
export default function SiteFooter({ credit }) {
  return (
    <footer style={{ maxWidth: "1240px", margin: "0 auto", padding: "36px 24px 44px", display: "flex", flexDirection: "column", gap: "18px", fontSize: "14px", color: "#3B4775" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
        <Image src="/logo.png" alt="White Coat Abroad Studies" width={759} height={699} sizes="64px" style={{ width: "64px", height: "auto", display: "block" }} />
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
