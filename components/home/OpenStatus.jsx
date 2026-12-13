"use client";

import { useEffect, useState } from "react";
import { HOURS } from "@/lib/content/site";

// Live open / closed pill and the hours list with its "Today" tag (PLAN.md section 6.4).
// The clock is read only after mount, so the server and browser render the same markup:
// the pill reads "Monday to Saturday, 11 AM to 6 PM" with no dot until then.

function officeState(now) {
  let wd = "Mon";
  let mins = 720;
  try {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: HOURS.timeZone, weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(now);
    const get = (t) => (parts.find((x) => x.type === t) || {}).value;
    wd = get("weekday") || wd;
    mins = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  } catch {}
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
  const workDay = day >= 1;
  const isOpen = workDay && mins >= HOURS.openMinutes && mins < HOURS.closeMinutes;
  let status = "Open now, until 6 PM";
  if (!isOpen) {
    if (workDay && mins < HOURS.openMinutes) status = "Closed now. Opens at 11 AM today";
    else if (day === 6 || day === 0) status = "Closed now. Opens 11 AM Monday";
    else status = "Closed now. Opens 11 AM tomorrow";
  }
  return { workDay, isOpen, status };
}

// onRoyal: colours for the royal office panel (white text, faint white rules).
export default function OpenStatus({ onRoyal = false }) {
  const [state, setState] = useState(null);

  useEffect(() => {
    const tick = () => setState(officeState(new Date()));
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);

  const days = [
    { d: "Monday to Saturday", t: "11 AM to 6 PM", on: state ? state.workDay : false },
    { d: "Sunday", t: "Closed", on: state ? !state.workDay : false },
  ];

  return (
    <>
      <div role="status" style={{ marginTop: "24px", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "40px", padding: "0 16px", borderRadius: "999px", background: "#fff", border: "1px solid #D9E0F0", color: "#0B1640", fontSize: "15px", fontWeight: "600" }}>
        {state && <span aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "50%", background: state.isOpen ? "#1E9E62" : "#C2452D" }}></span>}
        {state ? state.status : "Monday to Saturday, 11 AM to 6 PM"}
      </div>
      <dl className={onRoyal ? "d-hours-royal" : undefined} style={{ margin: "18px 0 0", maxWidth: "420px", display: "flex", flexDirection: "column", fontSize: "16px", color: onRoyal ? "#DCE6FF" : "#3B4775", fontVariantNumeric: "tabular-nums" }}>
        {days.map((d) => (
          <div key={d.d} className={`d-day${d.on ? " on" : ""}`} style={{ display: "flex", justifyContent: "space-between", gap: "20px", padding: "12px 0", borderTop: onRoyal ? "1px solid rgba(255,255,255,.22)" : "1px solid #D9E0F0" }}>
            <dt>{d.d}<span className="d-today">Today</span></dt>
            <dd style={{ margin: "0" }}>{d.t}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
