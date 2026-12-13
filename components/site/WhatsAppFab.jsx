import { waLink } from "@/lib/whatsapp";

// Floating WhatsApp button (.d-wa). Fades in between 260px and 480px of scroll where
// scroll-driven animations are supported. Not used on the 404 or internal support pages.
export default function WhatsAppFab() {
  return (
    <a className="d-wa" href={waLink()} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.5 11.6a8.4 8.4 0 0 1-12.5 7.3L3.5 20.4l1.5-4.4a8.4 8.4 0 1 1 15.5-4.4z" />
        <path d="M9 9.2c0 3 2.6 5.6 5.6 5.6" />
      </svg>
      <span>Chat on WhatsApp</span>
    </a>
  );
}
