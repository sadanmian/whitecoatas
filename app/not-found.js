import Link from "next/link";
import ArrowSwap from "@/components/site/ArrowSwap";
import NotFoundMap from "@/components/site/NotFoundMap";
import NotFoundSign from "@/components/site/NotFoundSign";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { WA_MESSAGES, waLink } from "@/lib/whatsapp";

// 404. Royal panel, two prints; the second drops in and lands tilted (.n-fall).
// Header and footer, no floating WhatsApp button.
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <div style={{ padding: "clamp(8px,1.2vw,16px)" }}>
        <section className="d-tex" style={{ borderRadius: "clamp(20px,2.4vw,32px)", background: "#1B4DBE", color: "#fff", overflow: "hidden" }}>
          <div style={{ maxWidth: "1208px", margin: "0 auto", padding: "clamp(48px,6vw,88px) clamp(20px,3vw,32px) clamp(64px,8vw,112px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(430px,100%), 1fr))", gap: "clamp(40px,5vw,72px)", alignItems: "center" }}>
            <div>
              <p className="d-in1" style={{ margin: "0", fontSize: "17px", fontWeight: "600", color: "#DCE6FF", fontVariantNumeric: "tabular-nums" }}>Error 404</p>
              <h1 style={{ margin: "14px 0 0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(52px,7vw,92px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.97" }}>
                <span className="d-w"><span>This</span></span>{" "}
                <span className="d-w"><span style={{ animationDelay: ".07s" }}>page</span></span>{" "}
                <span className="d-still" style={{ display: "inline-block", padding: "0 .16em .04em", borderRadius: ".14em", background: "#FF5B3A", color: "#0B1640", transform: "rotate(-2.5deg)" }}>isn&apos;t</span>{" "}
                <span className="d-w"><span style={{ animationDelay: ".14s" }}>here.</span></span>
              </h1>
              <p className="d-in1 d-d3" style={{ margin: "26px 0 0", maxWidth: "480px", fontSize: "clamp(18px,1.6vw,20px)", lineHeight: "1.55", color: "#DCE6FF" }}>The link may be old, or the page has moved. The homepage has every country, every fee and the way to reach us.</p>
              <div className="d-in1 d-d4" style={{ marginTop: "32px", display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
                <Link className="d-btn d-mag" href="/" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "56px", padding: "0 28px", borderRadius: "999px", background: "#FF5B3A", color: "#0B1640", fontWeight: "600", fontSize: "18px", textDecoration: "none" }}>
                  Back to the homepage
                  <ArrowSwap />
                </Link>
                <a href={waLink(WA_MESSAGES.notFound)} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", color: "#fff", fontSize: "18px", fontWeight: "500", textUnderlineOffset: "6px" }}>Or ask us on WhatsApp</a>
              </div>
            </div>
            <div className="d-collage" style={{ position: "relative", width: "100%", maxWidth: "520px", aspectRatio: "1 / 0.92", justifySelf: "center" }}>
              {/* First print: a drawn signpost in place of the reference's Bishkek photo, at the
                  owner's request, so both prints say "page not found". */}
              <div className="d-print d-in1 d-d1 d-p1" style={{ left: "4%", top: "2%", width: "52%", aspectRatio: "4 / 5", transform: "rotate(-5deg)", "--un": "5deg" }}>
                <div className="d-frame"><NotFoundSign /></div>
                <span className="d-tag" style={{ left: "16px", top: "-15px", transform: "rotate(-3deg)" }}>Try one of these</span>
              </div>
              {/* The second print drops in and lands tilted (.n-fall). It holds a drawn 404 map
                  instead of the reference's Tbilisi photo, at the owner's request. */}
              <div className="d-print n-fall" style={{ right: "2%", bottom: "0", width: "50%", aspectRatio: "4 / 5", transform: "rotate(13deg)", "--un": "-13deg" }}>
                <div className="d-frame"><NotFoundMap /></div>
                <span className="d-tag" style={{ right: "16px", bottom: "-15px", transform: "rotate(4deg)" }}>This page is not</span>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* No photographs on this page any more, so no credit line. */}
      <SiteFooter />
    </>
  );
}
