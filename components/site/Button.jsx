import ArrowSwap from "./ArrowSwap";

// Pill link in the reference's three looks. Sizes differ per place in the reference, so the
// caller passes the exact minHeight / padding / fontSize (and any margin) in `style`.
//   primary:   coral, navy text, .d-btn lift on hover
//   secondary: navy, white text, .d-btn lift on hover
//   outline:   1.5px navy border, .d-out fill on hover
const VARIANTS = {
  primary: { className: "d-btn", style: { background: "#FF5B3A", color: "#0B1640" } },
  secondary: { className: "d-btn", style: { background: "#0B1640", color: "#fff" } },
  // Text colour comes from .d-out in design.css: an inline colour would beat the hover rule.
  outline: { className: "d-out", style: { border: "1.5px solid #0B1640" } },
};

export default function Button({
  href,
  variant = "primary",
  arrow = false,
  external = false,
  className = "",
  style,
  children,
  ...rest
}) {
  const v = VARIANTS[variant];
  const ext = external ? { target: "_blank", rel: "noopener" } : {};
  return (
    <a
      className={`${v.className}${className ? " " + className : ""}`}
      href={href}
      {...ext}
      {...rest}
      style={{
        display: "inline-flex",
        alignItems: "center",
        ...(arrow ? { gap: "10px" } : null),
        borderRadius: "999px",
        fontWeight: "600",
        textDecoration: "none",
        ...v.style,
        ...style,
      }}
    >
      {children}
      {arrow && <ArrowSwap />}
    </a>
  );
}
