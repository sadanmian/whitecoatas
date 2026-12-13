// The site's small icon set, drawn to match its arrows: 24px grid, round 1.9px stroke,
// currentColor unless a colour is passed. Used only where an icon says what will happen
// (open WhatsApp, call, email, map), never in front of every line.

function Svg({ size = 20, color = "currentColor", strokeWidth = 1.9, style, children }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", ...style }}>
      {children}
    </svg>
  );
}

export const PhoneIcon = (p) => (
  <Svg {...p}><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></Svg>
);

export const WhatsAppIcon = (p) => (
  <Svg {...p}><path d="M20.5 11.6a8.4 8.4 0 0 1-12.5 7.3L3.5 20.4l1.5-4.4a8.4 8.4 0 1 1 15.5-4.4z" /><path d="M9 9.2c0 3 2.6 5.6 5.6 5.6" /></Svg>
);

export const MailIcon = (p) => (
  <Svg {...p}><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 6.5l8.5 6 8.5-6" /></Svg>
);

export const PinIcon = (p) => (
  <Svg {...p}><path d="M12 21c-4-4.6-6.5-8-6.5-11a6.5 6.5 0 0 1 13 0c0 3-2.5 6.4-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></Svg>
);

export const ClockIcon = (p) => (
  <Svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Svg>
);

export const ArrowUpIcon = (p) => (
  <Svg strokeWidth={2.2} {...p}><path d="M12 19V5M6 11l6-6 6 6" /></Svg>
);
