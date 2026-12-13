"use client";

import { useState } from "react";
import { COUNTRIES } from "@/lib/content/countries";

// Flight routes from India to the six countries (owner's pick "B", 13 Dec 2026), on a royal
// band above the country picker. The selected country's route is coral; pointing at a route
// or a country lights it; clicking a country picks it in the picker below. The picker list
// stays the accessible control, so this band is a visual shortcut for pointer users and is
// hidden from assistive tech. The arcs draw in as the band scrolls up (.d-routes / .d-route).

const VIEW_W = 1200;
const VIEW_H = 420;
const ORIGIN = [1050, 352];

// Rough positions on the band, west to east, India bottom right.
const POINTS = {
  Georgia: [170, 170],
  Russia: [470, 70],
  Kazakhstan: [720, 120],
  Uzbekistan: [600, 220],
  Kyrgyzstan: [860, 190],
  Tajikistan: [780, 270],
};

function arc(x, y, i) {
  const mx = (ORIGIN[0] + x) / 2;
  const my = Math.min(ORIGIN[1], y) - 90 - i * 6;
  return `M${ORIGIN[0]} ${ORIGIN[1]} Q${mx} ${my} ${x} ${y}`;
}

export default function RoutesBand({ selected, onPick }) {
  const [hover, setHover] = useState(-1);
  const lit = hover >= 0 ? hover : selected;

  return (
    <div className="d-routes d-tex" aria-hidden="true" onMouseLeave={() => setHover(-1)} style={{ position: "relative", marginBottom: "clamp(32px,4vw,56px)", borderRadius: "clamp(20px,2.4vw,32px)", background: "#1B4DBE", color: "#fff", overflow: "hidden" }}>
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} preserveAspectRatio="xMidYMin meet" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
        {COUNTRIES.map((c, i) => {
          const [x, y] = POINTS[c.name];
          const on = i === lit;
          const d = arc(x, y, i);
          return (
            <g key={c.name}>
              <path className="d-route" d={d} pathLength="1" fill="none" stroke={on ? "#FF5B3A" : "rgba(255,255,255,.42)"} strokeWidth={on ? 3 : 1.5} strokeLinecap="round" style={{ animationRange: `entry ${10 + i * 7}% cover ${36 + i * 5}%` }} />
              <path d={d} fill="none" stroke="transparent" strokeWidth="24" style={{ pointerEvents: "stroke", cursor: "pointer" }} onMouseEnter={() => setHover(i)} onClick={() => onPick(i)} />
              <circle cx={x} cy={y} r={on ? 8 : 5.5} fill={on ? "#FF5B3A" : "#fff"} />
            </g>
          );
        })}
        <circle cx={ORIGIN[0]} cy={ORIGIN[1]} r="9" fill="#FF5B3A" stroke="#fff" strokeWidth="3" />
        <text x={ORIGIN[0]} y={ORIGIN[1] + 40} textAnchor="middle" fontSize="18" fontWeight="600" fill="#DCE6FF" style={{ fontFamily: "var(--font-instrument), system-ui, sans-serif" }}>India</text>
      </svg>
      {COUNTRIES.map((c, i) => {
        const [x, y] = POINTS[c.name];
        return (
          <button key={c.name} type="button" tabIndex={-1} className={`d-route-pin${i === lit ? " on" : ""}`} style={{ left: `${(x / VIEW_W) * 100}%`, top: `${(y / VIEW_H) * 100}%` }} onMouseEnter={() => setHover(i)} onClick={() => onPick(i)}>
            {c.name}
          </button>
        );
      })}
      <p style={{ position: "absolute", left: "clamp(20px,4vw,48px)", bottom: "clamp(18px,3vw,40px)", margin: "0", maxWidth: "min(440px, 60%)", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(18px,2.2vw,30px)", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.15", pointerEvents: "none" }}>Six countries where we place students. Pick one.</p>
    </div>
  );
}
