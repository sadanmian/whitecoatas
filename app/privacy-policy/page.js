import Link from "next/link";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import Toc from "@/components/privacy/Toc";
import PolicySections from "@/components/privacy/PolicySections";
import { PRIVACY_EFFECTIVE, PRIVACY_INTRO, PRIVACY_SECTIONS } from "@/lib/content/privacy";

export const metadata = {
  title: "Privacy Policy – White Coat Abroad Studies",
  description:
    "How White Coat Abroad Studies collects, uses, and protects your personal information when you visit our website or submit your details through our forms.",
};

const scope = PRIVACY_SECTIONS.map((_, i) => `--s${i + 1}`).join(", ");

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      {/* 3px coral reading-progress line (.p-bar), driven by the root scroll. */}
      <div aria-hidden="true" style={{ position: "sticky", top: "0", zIndex: "25", height: "3px", marginBottom: "-3px" }}>
        <div className="p-bar" style={{ height: "100%", background: "#FF5B3A", transformOrigin: "left center", transform: "scaleX(0)" }}></div>
      </div>
      <section style={{ background: "#F5F7FC", borderBottom: "1px solid #E3E8F3" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(40px,5vw,72px) 24px clamp(40px,5vw,64px)" }}>
          <Link className="d-in1" href="/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", color: "#3B4775", fontSize: "15px", fontWeight: "500", textDecoration: "none" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            Back to the homepage
          </Link>
          <h1 style={{ margin: "14px 0 0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(48px,6.4vw,88px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" }}>
            <span className="d-w"><span>Privacy</span></span>{" "}
            <span className="d-w"><span style={{ animationDelay: ".08s" }}>policy</span></span>
          </h1>
          <p className="d-in1 d-d2" style={{ margin: "20px 0 0", fontSize: "17px", fontWeight: "600", color: "#0B1640" }}>{PRIVACY_EFFECTIVE}</p>
          <p className="d-in1 d-d3" style={{ margin: "14px 0 0", maxWidth: "720px", fontSize: "19px", lineHeight: "1.6", color: "#2C3766" }}>{PRIVACY_INTRO[0]}</p>
          <p className="d-in1 d-d3" style={{ margin: "12px 0 0", maxWidth: "720px", fontSize: "19px", lineHeight: "1.6", color: "#2C3766" }}>{PRIVACY_INTRO[1]}</p>
        </div>
      </section>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(32px,4vw,56px) 24px clamp(56px,7vw,88px)", display: "flex", flexWrap: "wrap", gap: "24px clamp(40px,6vw,96px)", alignItems: "flex-start", timelineScope: scope }}>
        <Toc />
        <PolicySections />
      </div>
      <SiteFooter />
      <WhatsAppFab />
    </>
  );
}
