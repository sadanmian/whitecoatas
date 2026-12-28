"use client";

// Opens Redacto's preference center. The data-redacto-preferences attribute tells Redacto the
// page has this link (so it shows no floating icon), but its own click handler does not always
// reach a link React rendered after a client-side page change, and then href="#" jumped to the
// top of the page. So the click is handled here: never follow the "#", open the preferences
// directly, and if Redacto has not loaded (blocked or offline) go to the cookie policy instead.
export default function CookieSettingsLink({ children, className, style }) {
  const open = (e) => {
    e.preventDefault();
    const r = typeof window !== "undefined" ? window.Redacto : undefined;
    if (r && typeof r.showPreferences === "function") r.showPreferences();
    else window.location.assign("/cookie-policy#p3");
  };
  return (
    <a href="#" data-redacto-preferences="" onClick={open} className={className} style={style}>
      {children}
    </a>
  );
}
