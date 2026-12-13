import Image from "next/image";

// A tilted, framed photo with one pill tag pinned over an edge (.d-print / .d-frame / .d-tag).
// `style` carries the print's exact placement, size, aspect ratio and rotation from the
// reference; `un` is the counter-rotation it straightens to on hover. The tag is a child of
// the print so it always moves with it.
export default function PhotoPrint({
  className = "",
  style,
  un,
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  tag,
  tagStyle,
  tagClassName = "",
  frameStyle,
  children,
}) {
  return (
    <div className={`d-print${className ? " " + className : ""}`} style={{ ...style, "--un": un }}>
      <div className="d-frame" style={frameStyle}>
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} />
      </div>
      {tag && (
        <span className={`d-tag${tagClassName ? " " + tagClassName : ""}`} style={tagStyle}>
          {tag}
        </span>
      )}
      {children}
    </div>
  );
}
