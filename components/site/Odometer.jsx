"use client";

import { useEffect, useRef, useState } from "react";

const DIGITS = "0123456789".split("");

// A figure whose digits roll into place like an odometer when it comes into view
// ("Rs 30,000", "8,200 USD"). The server renders the final figure, so it reads correctly
// before JavaScript, with reduced motion, and for screen readers (the rolling digits are
// hidden from them). Each digit keeps the width of its final glyph, so nothing shifts.
export default function Odometer({ value }) {
  const ref = useRef(null);
  const [state, setState] = useState("idle"); // idle (final figure), armed (at 0), on (rolling)

  useEffect(() => {
    const el = ref.current;
    if (!el || !/\d/.test(value)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already on screen: leave it
    setState("armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("on");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  let n = 0;
  return (
    <span ref={ref} className={`d-odo${state === "idle" ? "" : ` ${state}`}`}>
      <span className="d-sr">{value}</span>
      <span aria-hidden="true">
        {value.split("").map((ch, i) => {
          if (!/\d/.test(ch)) return <span key={i}>{ch}</span>;
          const k = n++;
          return (
            <span key={i} className="d-odo-d" style={{ "--d": ch, "--k": k }}>
              <span className="d-odo-ghost">{ch}</span>
              <span className="d-odo-strip">
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
