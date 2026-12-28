"use client";

import { useEffect, useRef, useState } from "react";

// Redacto's live cookie list. Redacto fills any element with data-redacto-cookie-declaration
// on a fresh page load, including one added just after load. If that element were in the
// server HTML, Redacto could fill it before React hydrates and React would rebuild the page
// over the mismatch, so the element is added here, after hydration, into a box React leaves
// empty. Redacto does not fill it after a client-side page change (the footer link to this
// page is a full load for that reason); if the list is still empty after a few seconds, a
// note offers a reload.
export default function CookieDeclaration() {
  const ref = useRef(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const host = document.createElement("div");
    host.setAttribute("data-redacto-cookie-declaration", "");
    box.appendChild(host);
    const timer = setTimeout(() => {
      if (!host.childElementCount) setMissing(true);
    }, 3000);
    return () => {
      clearTimeout(timer);
      host.remove();
    };
  }, []);

  return (
    <>
      <div ref={ref} className={`p-decl${missing ? " is-missing" : ""}`} />
      {missing && (
        <p className="p-decl-missing" role="status">
          The cookie list did not load this time.
          <button type="button" onClick={() => window.location.reload()}>Reload the page</button>
        </p>
      )}
    </>
  );
}
