import Button from "@/components/site/Button";
import PanelPhoto from "@/components/site/PanelPhoto";
import PhotoPrint from "@/components/site/PhotoPrint";
import OfficeMap from "./OfficeMap";
import OpenStatus from "./OpenStatus";
import { PhoneIcon, PinIcon } from "@/components/site/Icons";
import { ADDRESS, MAPS_DIRECTIONS_URL, PHONE_TEL, PHONE_SHORT } from "@/lib/content/site";

// #office (tint). Owner's choice (13 Dec 2026): the top of the section is a royal panel with
// the office desk photo behind it in a blue duotone and in full colour under the pointer
// (PanelPhoto). Heading, address, live status, hours and the two actions sit on the left;
// the office room print stays on the right. The drawn map follows below.
export default function Office() {
  return (
    <section id="office" style={{ background: "#F5F7FC", borderBottom: "1px solid #E3E8F3" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px" }}>
        <div className="d-photo" style={{ borderRadius: "clamp(20px,2.4vw,32px)", background: "#1B4DBE", color: "#fff", overflow: "hidden" }}>
          <PanelPhoto src="/photos/office-desk.jpg" width={1600} height={2133} position="50% 42%" />
          <div style={{ padding: "clamp(40px,5.5vw,80px) clamp(24px,4vw,64px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px,100%), 1fr))", gap: "clamp(40px,6vw,96px)", alignItems: "center" }}>
            <div>
              <h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(40px,5vw,68px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" }}>Come and sit with us.</h2>
              <p style={{ margin: "22px 0 0", maxWidth: "460px", fontSize: "18px", lineHeight: "1.55", color: "#DCE6FF" }}>Bring the NEET scorecard and your questions. We go through the universities and their fee sheets with you at this table.</p>
              <p style={{ margin: "28px 0 0", maxWidth: "420px", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "22px", fontWeight: "600", letterSpacing: "-0.01em", lineHeight: "1.3" }}>{ADDRESS}</p>
              <OpenStatus onRoyal />
              <div style={{ marginTop: "26px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <Button href={MAPS_DIRECTIONS_URL} external arrow className="d-mag" style={{ minHeight: "54px", padding: "0 26px", fontSize: "17px" }}><PinIcon size={18} />Get directions</Button>
                <a className="d-btn" href={PHONE_TEL} style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "54px", padding: "0 24px", borderRadius: "999px", border: "1.5px solid rgba(255,255,255,.7)", color: "#fff", fontWeight: "600", fontSize: "17px", textDecoration: "none", fontVariantNumeric: "tabular-nums" }}><PhoneIcon size={18} />Call {PHONE_SHORT}</a>
              </div>
            </div>
            <div style={{ position: "relative", width: "100%", maxWidth: "460px", aspectRatio: "4 / 3.4", justifySelf: "center" }}>
              <PhotoPrint style={{ left: "6%", top: "6%", width: "88%", aspectRatio: "4 / 3", transform: "rotate(3deg)" }} un="-3deg" src="/photos/office-room.jpg" width={1600} height={1200} sizes="(max-width: 900px) 80vw, 420px" alt="The screen and window wall in the office meeting room" tag="Sector 142, Noida" tagClassName="d-tag-flip" tagStyle={{ left: "16px", bottom: "-15px", transform: "rotate(-3deg)" }} />
            </div>
          </div>
        </div>
        <OfficeMap />
      </div>
    </section>
  );
}
