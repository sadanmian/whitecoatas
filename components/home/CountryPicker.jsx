"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import Button from "@/components/site/Button";
import { COUNTRIES } from "@/lib/content/countries";
import { countryMessage, waLink } from "@/lib/whatsapp";
import useNear from "@/lib/useNear";
import RoutesBand from "./RoutesBand";

// #countries. Six names on the left; all six photos are stacked and cross-fade (.d-shot).
// The reference re-runs the fact animation by alternating two identical keyframe names
// (.d-sw-a / .d-sw-b); a React key on the panel does the same job (PLAN.md section 6.6).
export default function CountryPicker() {
  const [sel, setSel] = useState(0);
  const cur = COUNTRIES[sel];
  // The first photo renders straight away; the other five mount once the section is near,
  // so a phone does not download six photos on page load.
  const sectionRef = useRef(null);
  const near = useNear(sectionRef, "200px 0px");
  // Opening the Fergana page from the Uzbekistan card: where the browser has view
  // transitions, the card's photo grows into the "Campus front" print on the Fergana hero
  // (.d-vt-fergana). Otherwise, or with reduced motion, the link navigates as usual.
  const router = useRouter();
  const openFergana = (e) => {
    const href = e.currentTarget.getAttribute("href");
    if (!document.startViewTransition || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    const photo = sectionRef.current?.querySelector(".d-shot.on");
    if (photo) photo.style.viewTransitionName = "d-fergana";
    document.documentElement.classList.add("d-vt");
    const t = document.startViewTransition(
      () =>
        new Promise((resolve) => {
          router.push(href);
          // Rendering is paused during the update, so poll with timers, not frames.
          const start = Date.now();
          const check = () => (document.querySelector(".d-vt-fergana") || Date.now() - start > 4000 ? resolve() : setTimeout(check, 25));
          check();
        }),
    );
    t.finished.finally(() => {
      if (photo) photo.style.viewTransitionName = "";
      if (!document.querySelector(".d-vt-fergana")) document.documentElement.classList.remove("d-vt");
    });
  };
  // On a touch screen, swiping the photo left or right moves to the next or previous
  // country. Mostly-vertical moves are left to the page scroll (touch-action: pan-y).
  const swipe = useRef(null);
  const onDown = (e) => {
    if (e.pointerType === "mouse") return;
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    setSel((i) => (i + (dx < 0 ? 1 : -1) + COUNTRIES.length) % COUNTRIES.length);
  };

  return (
    <section ref={sectionRef} id="countries" style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px" }}>
      <RoutesBand selected={sel} onPick={setSel} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px,100%), 1fr))", gap: "clamp(32px,5vw,72px)", alignItems: "center" }}>
        <div>
          <div role="group" aria-label="Six countries where we place students. Pick one." style={{ display: "flex", flexDirection: "column" }}>
            {COUNTRIES.map((c, i) => (
              <button key={c.name} type="button" className={`d-cty${i === sel ? " on" : ""}`} aria-pressed={i === sel} onClick={() => setSel(i)}>
                {c.name}
              </button>
            ))}
          </div>
        </div>
        <div className="d-spot" style={{ borderRadius: "28px", overflow: "hidden", background: "#fff", border: "1px solid #E3E8F3" }}>
          <div className="d-swipe" onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => (swipe.current = null)} style={{ position: "relative", aspectRatio: "16 / 10", background: "#DCE6FF", overflow: "hidden" }}>
            {COUNTRIES.map((c, i) => (i === 0 || i === sel || near) && (
              <Image key={c.name} className={`d-shot${i === sel ? " on" : ""}`} src={c.img} alt={c.alt} width={c.w} height={c.h} sizes="(max-width: 900px) 100vw, 620px" style={{ objectPosition: c.pos }} />
            ))}
            <div className="d-dots" aria-hidden="true">
              {COUNTRIES.map((c, i) => (
                <span key={c.name} className={i === sel ? "on" : undefined} />
              ))}
            </div>
          </div>
          <div key={sel} className="d-sw-a" style={{ padding: "clamp(24px,3vw,36px)" }}>
            <h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(26px,2.6vw,34px)", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.1" }}>{cur.title}</h2>
            <dl style={{ margin: "20px 0 0", display: "flex", flexDirection: "column" }}>
              {cur.facts.map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: "20px", padding: "13px 0", borderTop: "1px solid #E3E8F3", fontSize: "16px" }}>
                  <dt style={{ color: "#3B4775" }}>{k}</dt>
                  <dd style={{ margin: "0", fontWeight: "600", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{v}</dd>
                </div>
              ))}
            </dl>
            <Button href={waLink(countryMessage(cur.name))} external variant="secondary" arrow style={{ marginTop: "22px", minHeight: "52px", padding: "0 26px", fontSize: "16px" }}>
              Get the {cur.name} fee sheets
            </Button>
            {cur.page && (
              <Link href="/universities/fergana-medical-institute" onClick={openFergana} style={{ margin: "22px 0 0 18px", display: "inline-flex", alignItems: "center", minHeight: "52px", fontSize: "16px", fontWeight: "600", textUnderlineOffset: "5px" }}>
                See the full Fergana page
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
