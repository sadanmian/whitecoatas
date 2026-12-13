"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV, navHref, PHONE_TEL, PHONE_SHORT } from "@/lib/content/site";
import { waLink } from "@/lib/whatsapp";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

// Sticky header (.d-head). On the homepage the nav links are in-page anchors; elsewhere
// they point at "/#...". Below 820px the links are hidden by the reference CSS, so a menu
// button opens a plain sheet with the same links (PLAN.md section 6.8).
export default function SiteHeader({ onHome = false }) {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    // A tap outside the header (sheet included) closes the menu.
    const onPointer = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 821px)");
    const onWide = (e) => {
      if (e.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    mq.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      mq.removeEventListener("change", onWide);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header ref={headerRef} className="d-head" style={{ position: "sticky", top: "0", zIndex: "20", background: "rgba(255,255,255,.9)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", borderBottom: "1px solid #E3E8F3" }}>
      <div className="d-head-in">
        {/* The owner's full logo (crest and wordmark), as on the live site: 64px wide. */}
        <Link href="/" aria-label="White Coat Abroad Studies, home" style={{ display: "flex", alignItems: "center", flex: "none", minHeight: "44px", textDecoration: "none", color: "#0B1640" }}>
          <Image src="/logo.png" alt="White Coat Abroad Studies" width={759} height={699} sizes="64px" priority style={{ width: "64px", height: "auto", display: "block" }} />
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
        <a className="d-btn d-head-wa" href={waLink()} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 20px 0 16px", borderRadius: "999px", background: "#FF5B3A", color: "#0B1640", fontSize: "15px", fontWeight: "600", textDecoration: "none" }}><WhatsAppIcon size={18} />WhatsApp us</a>
      </div>
      {/* Always rendered so it can animate open and shut; inert and hidden from AT when shut. */}
      <div id="d-menu" className={`d-menu${open ? " on" : ""}`} inert={!open} aria-hidden={!open}>
        <nav aria-label="Main, mobile">
          {NAV.map((n) => (
            <a key={n.id} className="d-menu-link" href={navHref(n.id, onHome)} onClick={close}>
              {n.label}
            </a>
          ))}
          <a className="d-out" href={PHONE_TEL} onClick={close} style={{ marginTop: "20px", display: "inline-flex", alignItems: "center", minHeight: "54px", padding: "0 24px", borderRadius: "999px", border: "1.5px solid #0B1640", fontWeight: "600", fontSize: "17px", textDecoration: "none", fontVariantNumeric: "tabular-nums", gap: "10px" }}><PhoneIcon size={18} />Call {PHONE_SHORT}</a>
        </nav>
      </div>
    </header>
  );
}
