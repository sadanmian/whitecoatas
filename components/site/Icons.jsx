import {
  ArrowUpIcon as PhArrowUp,
  CheckIcon as PhCheck,
  CopySimpleIcon as PhCopy,
  ClockIcon as PhClock,
  EnvelopeSimpleIcon as PhEnvelope,
  MapPinIcon as PhMapPin,
  NavigationArrowIcon as PhNavigation,
  PhoneIcon as PhPhone,
  WhatsappLogoIcon as PhWhatsapp,
} from "@phosphor-icons/react/dist/ssr";

// The site's icons, from Phosphor (MIT; chosen by the owner on 13 Dec 2026 over Lucide,
// Tabler and Iconoir, see the "Icon libraries compared" board). Phosphor's "bold" weight
// draws a stroke of about 1.9px at 20px, the same weight as the site's own arrows.
// The /dist/ssr build has no React context, so these work in server and client components.
// Use them only where an icon says what will happen (call, WhatsApp, email, map, hours),
// never in front of every line.

function wrap(Icon) {
  function SiteIcon({ size = 20, color = "currentColor", style }) {
    return <Icon size={size} color={color} weight="bold" aria-hidden="true" focusable="false" style={{ flex: "none", display: "block", ...style }} />;
  }
  return SiteIcon;
}

export const PhoneIcon = wrap(PhPhone);
export const WhatsAppIcon = wrap(PhWhatsapp);
export const MailIcon = wrap(PhEnvelope);
export const PinIcon = wrap(PhMapPin);
export const ClockIcon = wrap(PhClock);
export const ArrowUpIcon = wrap(PhArrowUp);
export const DirectionsIcon = wrap(PhNavigation);
export const CopyIcon = wrap(PhCopy);
export const CheckIcon = wrap(PhCheck);
