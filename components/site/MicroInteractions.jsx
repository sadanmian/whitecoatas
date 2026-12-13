"use client";

import { useEffect } from "react";

// Pointer micro-interactions for the whole site (owner's choice, 13 Dec 2026, canvas
// "Micro-interactions"). One delegated listener drives three effects:
//   .d-print   the photo inside a print tilts in 3D toward the pointer (--rx/--ry on .d-frame)
//   .d-spot    a soft light follows the pointer across a card (--mx/--my)
//   .d-mag     a main button leans a few pixels toward the pointer (translate)
//   .d-photo   a royal panel's photo shows in full colour around the pointer (--tx/--ty)
// Only for a fine pointer that can hover, and never with reduced motion set.

const TILT = 9; // degrees at the print's edge
const PULL_X = 0.1;
const PULL_Y = 0.2;

function reset(el, kind) {
  if (!el) return;
  if (kind === "print") {
    const frame = el.querySelector(".d-frame");
    if (frame) {
      frame.style.removeProperty("--rx");
      frame.style.removeProperty("--ry");
    }
  } else if (kind === "mag") {
    el.style.removeProperty("translate");
  } else if (kind === "tex") {
    el.style.removeProperty("--tx");
    el.style.removeProperty("--ty");
  }
}

export default function MicroInteractions() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || calm.matches) return;

    const active = { print: null, mag: null, tex: null };
    let frame = 0;
    let last = null;

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const t = e.target instanceof Element ? e.target : null;

      const print = t && t.closest(".d-print");
      if (active.print && active.print !== print) reset(active.print, "print");
      active.print = print;
      if (print) {
        const r = print.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        const f = print.querySelector(".d-frame");
        if (f) {
          f.style.setProperty("--ry", `${(x * TILT * 2).toFixed(2)}deg`);
          f.style.setProperty("--rx", `${(-y * TILT * 2).toFixed(2)}deg`);
        }
      }

      const spot = t && t.closest(".d-spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${Math.round(e.clientX - r.left)}px`);
        spot.style.setProperty("--my", `${Math.round(e.clientY - r.top)}px`);
      }

      const tex = t && t.closest(".d-photo");
      if (active.tex && active.tex !== tex) reset(active.tex, "tex");
      active.tex = tex;
      if (tex) {
        const r = tex.getBoundingClientRect();
        tex.style.setProperty("--tx", `${Math.round(e.clientX - r.left)}px`);
        tex.style.setProperty("--ty", `${Math.round(e.clientY - r.top)}px`);
      }

      const mag = t && t.closest(".d-mag");
      if (active.mag && active.mag !== mag) reset(active.mag, "mag");
      active.mag = mag;
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = (e.clientX - r.left - r.width / 2) * PULL_X;
        const dy = (e.clientY - r.top - r.height / 2) * PULL_Y;
        mag.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      }
    };

    const onMove = (e) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      reset(active.print, "print");
      reset(active.mag, "mag");
      reset(active.tex, "tex");
      active.print = active.mag = active.tex = null;
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      onLeave();
    };
  }, []);

  return null;
}
