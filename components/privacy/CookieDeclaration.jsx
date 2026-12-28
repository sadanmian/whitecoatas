"use client";

import { useEffect, useRef } from "react";

// Redacto's live cookie list. Redacto fills any element with data-redacto-cookie-declaration,
// including one added after load. If that element were in the server HTML, Redacto could fill
// it before React hydrates and React would rebuild the page over the mismatch, so the element
// is added here, after hydration, into a box React leaves empty.
export default function CookieDeclaration() {
  const ref = useRef(null);
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const host = document.createElement("div");
    host.setAttribute("data-redacto-cookie-declaration", "");
    box.appendChild(host);
    return () => host.remove();
  }, []);
  return <div ref={ref} className="p-decl" />;
}
