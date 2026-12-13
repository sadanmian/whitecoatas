"use client";

import { useState } from "react";
import Button from "@/components/site/Button";
import { RUSSIA_FEES } from "@/lib/content/russia-fees";
import { compareMessage, waLink } from "@/lib/whatsapp";

// Under the fee list: up to three universities side by side, with the figures exactly as
// printed. Nothing is added up or converted, because the sheets mix rubles and USD and some
// hostel figures carry no currency. Each column can open its printed sheet in the list.
const FIELDS = [
  ["Tuition a year", "tuition"],
  ["Hostel a year", "hostel"],
  ["Tuition, six years", "six"],
];

export default function FeeCompare({ onOpenSheet }) {
  const [picks, setPicks] = useState([RUSSIA_FEES[0].name, RUSSIA_FEES[1].name, ""]);
  const chosen = picks.map((n) => RUSSIA_FEES.find((u) => u.name === n)).filter(Boolean);

  const pick = (i) => (e) => {
    const v = e.target.value;
    setPicks((p) => p.map((x, j) => (j === i ? v : x)));
  };

  return (
    <div className="d-cmp">
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "end", justifyContent: "space-between", gap: "12px 32px" }}>
        <div>
          <h3 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(26px,2.6vw,34px)", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.1" }}>Put three side by side.</h3>
          <p style={{ margin: "8px 0 0", maxWidth: "520px", fontSize: "16px", lineHeight: "1.55", color: "#3B4775" }}>The figures are as printed, in the currency of each sheet. Nothing is added up or converted.</p>
        </div>
        {chosen.length > 0 && (
          <Button href={waLink(compareMessage(chosen.map((u) => u.name)))} external variant="secondary" arrow style={{ minHeight: "50px", padding: "0 24px", fontSize: "16px" }}>
            Ask about {chosen.length === 1 ? "this one" : `these ${chosen.length}`}
          </Button>
        )}
      </div>
      <div className="d-cmp-cols">
        {picks.map((name, i) => {
          const u = RUSSIA_FEES.find((x) => x.name === name);
          const id = `d-cmp-${i}`;
          return (
            <div key={i} className={`d-cmp-col${u ? "" : " empty"}`}>
              <label htmlFor={id} className="d-sr">University {i + 1}</label>
              <select id={id} className="d-in" value={name} onChange={pick(i)}>
                <option value="">Add a university</option>
                {RUSSIA_FEES.map((x) => (
                  <option key={x.name} value={x.name} disabled={x.name !== name && picks.includes(x.name)}>
                    {x.name}
                  </option>
                ))}
              </select>
              {u ? (
                <div key={u.name} className="d-sw-a">
                  <p style={{ margin: "14px 0 0", fontSize: "14px", color: "#3B4775" }}>{u.city}{u.tag === "hostel" ? " · Hostel included" : ""}</p>
                  <dl style={{ margin: "10px 0 0" }}>
                    {FIELDS.map(([label, k]) => (
                      <div key={k} className="d-cmp-row">
                        <dt>{label}</dt>
                        <dd>{u[k]}</dd>
                      </div>
                    ))}
                  </dl>
                  <button type="button" className="d-cmp-sheet" onClick={() => onOpenSheet(u.name)}>See the printed sheet</button>
                </div>
              ) : (
                <p style={{ margin: "14px 0 0", fontSize: "15px", lineHeight: "1.5", color: "#3B4775" }}>Pick one of the sixteen to compare it here.</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
