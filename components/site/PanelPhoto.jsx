import Image from "next/image";

// A photo behind a royal panel (owner's pick, 13 Dec 2026, "Texture options" round 4, option 1):
// the photo in a blue duotone across the panel, a royal scrim so the words stay readable, and
// the same photo in full colour under the pointer like a torch. It drifts as the panel
// scrolls. Put it as the first child of an element with class "d-photo" (which also gets the
// pointer position from MicroInteractions.jsx). `even` uses a flat scrim for panels whose
// text runs across the full width, such as the footer.
export default function PanelPhoto({ src, width, height, position = "50% 50%", even = false }) {
  const img = (
    <Image src={src} alt="" width={width} height={height} sizes="(max-width: 1240px) 100vw, 1240px" fetchPriority="low" style={{ objectPosition: position }} />
  );
  return (
    <div className="d-ph" aria-hidden="true">
      <div className="d-ph-base">{img}</div>
      {/* The torch sits under the scrim, so the words on the left stay readable while the
          open right side shows the photo in full colour. */}
      <div className="d-ph-torch">{img}</div>
      <div className={`d-ph-scrim${even ? " even" : ""}`} />
    </div>
  );
}
