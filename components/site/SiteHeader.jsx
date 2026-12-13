"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV, navHref, PHONE_TEL, PHONE_SHORT } from "@/lib/content/site";
import { waLink } from "@/lib/whatsapp";

// Sticky header (.d-head). On the homepage the nav links are in-page anchors; elsewhere
// they point at "/#...". Below 820px the links are hidden by the reference CSS, so a menu
// button opens a plain sheet with the same links (PLAN.md section 6.8).
export default function SiteHeader({ onHome = false }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 821px)");
    const onWide = (e) => {
      if (e.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="d-head" style={{ position: "sticky", top: "0", zIndex: "20", background: "rgba(255,255,255,.9)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderBottom: "1px solid #E3E8F3" }}>
      <div className="d-head-in">
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "44px", textDecoration: "none", color: "#0B1640" }}>
          <Image src="/brand/crest.png" alt="" width={44} height={44} style={{ width: "44px", height: "44px", display: "block" }} />
          <span style={{ fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontWeight: "700", fontSize: "19px", letterSpacing: "-0.01em" }}>White Coat Abroad Studies</span>
        </Link>
        <nav className="d-links" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={navHref(n.id, onHome)}>
              {n.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className={`d-menu-btn${open ? " on" : ""}`}
          aria-expanded={open}
          aria-controls="d-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <a className="d-btn d-head-wa" href={waLink()} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 20px", borderRadius: "999px", background: "#FF5B3A", color: "#0B1640", fontSize: "15px", fontWeight: "600", textDecoration: "none" }}>WhatsApp us</a>
      </div>
      <div id="d-menu" className="d-menu" hidden={!open}>
        <nav aria-label="Main, mobile">
          {NAV.map((n) => (
            <a key={n.id} className="d-menu-link" href={navHref(n.id, onHome)} onClick={close}>
              {n.label}
            </a>
          ))}
          <a className="d-out" href={PHONE_TEL} onClick={close} style={{ marginTop: "20px", display: "inline-flex", alignItems: "center", minHeight: "54px", padding: "0 24px", borderRadius: "999px", border: "1.5px solid #0B1640", color: "#0B1640", fontWeight: "600", fontSize: "17px", textDecoration: "none", fontVariantNumeric: "tabular-nums" }}>Call {PHONE_SHORT}</a>
        </nav>
      </div>
    </header>
  );
}
