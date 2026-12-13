import Link from "next/link";
import Button from "@/components/site/Button";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_DISPLAY } from "@/lib/content/site";
import { waLink } from "@/lib/whatsapp";

// Unlisted internal page. Not linked from anywhere on the site and excluded
// from crawlers via the metadata below plus public/robots.txt.

// Swap this ID to change the video.
const YOUTUBE_VIDEO_ID = "aqz-KE-bpKQ"; // "Big Buck Bunny" — public sample clip

const helpTopics = [
  "Walkthrough of the enquiry and pre-registration flow",
  "How student documents are collected and verified",
  "Admission timelines and follow-up checkpoints",
  "Common questions raised by parents and students",
];

export const metadata = {
  title: "Internal Support – White Coat Abroad Studies",
  description:
    "Internal support walkthrough for the White Coat Abroad Studies team. Unlisted reference page.",
  robots: { index: false, follow: false, nocache: true },
};

const DISPLAY = "var(--font-bricolage), system-ui, sans-serif";
const CARD_H2 = { margin: "0", fontFamily: DISPLAY, fontSize: "clamp(28px,3vw,40px)", fontWeight: "700", letterSpacing: "-0.025em", lineHeight: "1.05" };

export default function InternalSupportPage() {
  return (
    <>
      <SiteHeader />
      <section style={{ background: "#F5F7FC", borderBottom: "1px solid #E3E8F3" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(40px,5vw,72px) 24px clamp(40px,5vw,64px)" }}>
          <Link className="d-in1" href="/" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", color: "#3B4775", fontSize: "15px", fontWeight: "500", textDecoration: "none" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            Back to the homepage
          </Link>
          <h1 style={{ margin: "14px 0 0", fontFamily: DISPLAY, fontSize: "clamp(48px,6.4vw,88px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" }}>
            <span className="d-w"><span>Internal</span></span>{" "}
            <span className="d-w"><span style={{ animationDelay: ".08s" }}>support</span></span>
          </h1>
          <p className="d-in1 d-d2" style={{ margin: "22px 0 0", display: "inline-flex", alignItems: "center", minHeight: "36px", padding: "0 14px", borderRadius: "999px", background: "#0B1640", color: "#fff", fontSize: "14px", fontWeight: "600" }}>Unlisted page, for the team only</p>
          <p className="d-in1 d-d3" style={{ margin: "16px 0 0", maxWidth: "680px", fontSize: "19px", lineHeight: "1.6", color: "#2C3766" }}>A short walkthrough for the White Coat Abroad Studies team. This page is not part of the public website. Please do not share the link with students or partners.</p>
        </div>
      </section>

      <section style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(40px,5vw,72px) 24px" }}>
        <h2 style={{ margin: "0", fontFamily: DISPLAY, fontSize: "clamp(38px,4.6vw,64px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" }}>Support walkthrough.</h2>
        <div className="s-video" style={{ position: "relative", marginTop: "32px", aspectRatio: "16 / 9", borderRadius: "28px", overflow: "hidden", background: "#0B1640" }}>
          {/* The Redacto consent script strips this iframe's src before
              hydration and restores it once the visitor consents, so the
              server and client markup intentionally differ here. */}
          <iframe
            suppressHydrationWarning
            src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}`}
            title="Internal support walkthrough"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
            allowFullScreen
            style={{ position: "absolute", inset: "0", width: "100%", height: "100%", border: "0" }}
          />
        </div>
      </section>

      <section style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px clamp(56px,7vw,88px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "40px clamp(36px,5vw,88px)", alignItems: "start" }}>
        <div>
          <h2 style={CARD_H2}>What this covers.</h2>
          <div style={{ marginTop: "22px", borderBottom: "1px solid #E3E8F3" }}>
            {helpTopics.map((t) => (
              <p key={t} style={{ margin: "0", padding: "16px 0", borderTop: "1px solid #E3E8F3", fontSize: "17px", lineHeight: "1.4", fontWeight: "500", color: "#0B1640" }}>{t}</p>
            ))}
          </div>
        </div>
        <div style={{ padding: "clamp(26px,3vw,40px)", borderRadius: "28px", background: "#F5F7FC", border: "1px solid #E3E8F3" }}>
          <h2 style={CARD_H2}>Still need help?</h2>
          <p style={{ margin: "14px 0 0", fontSize: "17px", lineHeight: "1.55", color: "#3B4775" }}>Reach the admissions desk directly if something in the walkthrough does not match what you are seeing.</p>
          <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "10px", fontSize: "17px", lineHeight: "1.5" }}>
            <a href={PHONE_TEL} style={{ fontVariantNumeric: "tabular-nums" }}>Call {PHONE_DISPLAY}</a>
            <a href={waLink()} target="_blank" rel="noopener" style={{ fontVariantNumeric: "tabular-nums" }}>WhatsApp {WHATSAPP_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </div>
          <Button href="/#contact" variant="secondary" arrow style={{ marginTop: "24px", minHeight: "52px", padding: "0 26px", fontSize: "16px" }}>Go to the contact section</Button>
        </div>
      </section>
      {/* The reference's credit line ("Photographs: White Coat Abroad Studies.") belonged to
          the still that stood in for the video. The live page shows the player instead, so
          there is no photograph to credit. */}
      <SiteFooter />
    </>
  );
}
