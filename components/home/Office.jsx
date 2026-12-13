import Image from "next/image";
import Button from "@/components/site/Button";
import PhotoPrint from "@/components/site/PhotoPrint";
import OfficeMap from "./OfficeMap";
import OpenStatus from "./OpenStatus";
import { PhoneIcon, PinIcon } from "@/components/site/Icons";
import { ADDRESS, MAPS_DIRECTIONS_URL, PHONE_TEL, PHONE_SHORT } from "@/lib/content/site";

// #office (tint): large office photo that moves inside its frame (.d-plx) with the second
// photo as a print, heading, address, live status, hours, two actions, then the drawn map.
export default function Office() {
  return (
    <section id="office" style={{ background: "#F5F7FC", borderBottom: "1px solid #E3E8F3" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px,100%), 1fr))", gap: "clamp(40px,6vw,96px)", alignItems: "center" }}>
          <div style={{ position: "relative", padding: "0 9% 9% 0" }}>
            <div className="d-fig" style={{ aspectRatio: "1 / 1", borderRadius: "28px", background: "#DCE6FF" }}>
              <Image className="d-plx" src="/photos/office-desk.jpg" alt="The meeting table at the White Coat Abroad Studies office in Noida" width={1600} height={2133} sizes="(max-width: 900px) 92vw, 520px" />
            </div>
            <PhotoPrint style={{ right: "0", bottom: "0", width: "46%", aspectRatio: "4 / 3", transform: "rotate(3deg)" }} un="-3deg" src="/photos/office-room.jpg" width={1600} height={1200} sizes="(max-width: 900px) 46vw, 270px" alt="The screen and window wall in the office meeting room" tag="Sector 142, Noida" tagClassName="d-tag-flip" tagStyle={{ left: "16px", bottom: "-15px", transform: "rotate(-3deg)" }} />
          </div>
          <div>
            <h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(40px,5vw,68px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" }}>Come and sit with us.</h2>
            <p style={{ margin: "22px 0 0", maxWidth: "460px", fontSize: "18px", lineHeight: "1.55", color: "#3B4775" }}>Bring the NEET scorecard and your questions. We go through the universities and their fee sheets with you at this table.</p>
            <p style={{ margin: "28px 0 0", maxWidth: "420px", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "22px", fontWeight: "600", letterSpacing: "-0.01em", lineHeight: "1.3" }}>{ADDRESS}</p>
            <OpenStatus />
            <div style={{ marginTop: "26px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Button href={MAPS_DIRECTIONS_URL} external arrow style={{ minHeight: "54px", padding: "0 26px", fontSize: "17px" }}><PinIcon size={18} />Get directions</Button>
              <Button href={PHONE_TEL} variant="outline" style={{ gap: "10px", minHeight: "54px", padding: "0 24px", fontSize: "17px", fontVariantNumeric: "tabular-nums" }}><PhoneIcon size={18} />Call {PHONE_SHORT}</Button>
            </div>
          </div>
        </div>
        <OfficeMap />
      </div>
    </section>
  );
}
