"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Button from "@/components/site/Button";
import FeeCompare from "./FeeCompare";
import { FEE_FILTERS, RUSSIA_FEES, SHEET_H, SHEET_W } from "@/lib/content/russia-fees";
import { universityMessage, waLink } from "@/lib/whatsapp";

// #fees (PLAN.md section 6.5). Three filter chips; "All sixteen" shows six rows and a
// "Show all sixteen" button. One row open at a time; changing the filter closes it.
// A row's printed sheet is not mounted until that row has been opened once.
export default function FeeList() {
  const [filter, setFilter] = useState("all");
  const [all, setAll] = useState(false);
  const [openRow, setOpenRow] = useState("");
  const [mounted, setMounted] = useState(() => new Set());
  // Sheet preview (owner's pick, 28 Dec 2026, "Fee row hover options" C): on a wide screen
  // with a mouse, a fixed panel beside the table shows the printed sheet of the row being
  // pointed at or focused, the first row's until then. The layout comes from CSS
  // (.d-feewrap), so the table never jumps; the pictures mount only where the panel shows.
  const [canPreview, setCanPreview] = useState(false);
  const [preview, setPreview] = useState("");
  const [seen, setSeen] = useState(() => new Set());
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1100px)");
    const update = () => setCanPreview(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const show = (name) => {
    setPreview(name);
    setSeen((m) => (m.has(name) ? m : new Set(m).add(name)));
  };

  const collapsed = filter === "all" && !all;
  const rows = RUSSIA_FEES.filter((u) => filter === "all" || u.tag === filter).slice(0, collapsed ? 6 : 16);

  const shown = rows.find((u) => u.name === preview) || rows[0];

  const toggle = (name) => {
    if (canPreview) show(name);
    if (openRow === name) {
      setOpenRow("");
      return;
    }
    if (mounted.has(name)) {
      setOpenRow(name);
      return;
    }
    // Mount the sheet first and open on a later frame, so the sheet starts from its
    // closed state and its tilt-in transition runs as in the reference.
    setMounted((m) => new Set(m).add(name));
    requestAnimationFrame(() => requestAnimationFrame(() => setOpenRow(name)));
  };

  // "See the printed sheet" in the compare panel: show all sixteen, open that row and
  // bring it into view.
  const openSheet = (name) => {
    setFilter("all");
    setAll(true);
    setMounted((m) => new Set(m).add(name));
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setOpenRow(name);
        const u = RUSSIA_FEES.find((x) => x.name === name);
        const row = u && document.getElementById(`fee-${u.sheet.slice(8, -5)}`)?.parentElement;
        row?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }),
    );
  };

  return (
    <section id="fees" style={{ background: "#F5F7FC", borderTop: "1px solid #E3E8F3", borderBottom: "1px solid #E3E8F3" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "20px 64px", alignItems: "end" }}>
          <h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(40px,5vw,68px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.98" }}>Every fee, <span className="d-hl">as printed</span>.</h2>
          <p style={{ margin: "0", maxWidth: "520px", fontSize: "17px", lineHeight: "1.6", color: "#3B4775" }}>Sixteen state medical universities in Russia. Every figure is copied from the printed fee sheet, in the currency it was printed in. Open a row to see the sheet itself.</p>
        </div>
        <div role="group" aria-label="Filter universities" style={{ marginTop: "36px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {FEE_FILTERS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`d-chip${filter === c.id ? " on" : ""}`}
              aria-pressed={filter === c.id}
              onClick={() => {
                setFilter(c.id);
                setOpenRow("");
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div className="d-feewrap">
        <div style={{ background: "#fff", border: "1px solid #E3E8F3", borderRadius: "20px", overflow: "hidden" }}>
          <div className="d-grid d-rowh" aria-hidden="true" style={{ padding: "15px 20px", borderBottom: "1px solid #0B1640", fontSize: "13px", fontWeight: "600", color: "#3B4775" }}>
            <span>University</span>
            <span>Tuition a year</span>
            <span>Hostel a year</span>
            <span>Tuition, six years</span>
            <span></span>
          </div>
          {rows.map((r) => {
            const on = openRow === r.name;
            const panelId = `fee-${r.sheet.slice(8, -5)}`;
            return (
              <div key={r.name} className={`d-row${on ? " on" : ""}`}>
                <button
                  type="button"
                  className="d-rowb d-grid"
                  aria-expanded={on}
                  aria-controls={panelId}
                  onClick={() => toggle(r.name)}
                  onPointerEnter={canPreview ? () => show(r.name) : undefined}
                  onFocus={canPreview ? () => show(r.name) : undefined}
                >
                  <span>
                    <span style={{ display: "block", fontSize: "17px", fontWeight: "600" }}>{r.name}</span>
                    <span style={{ display: "block", fontSize: "14px", color: "#3B4775" }}>{r.city}</span>
                  </span>
                  <span><span className="d-lbl">Tuition a year</span>{r.tuition}</span>
                  <span><span className="d-lbl">Hostel a year</span>{r.hostel}</span>
                  <span><span className="d-lbl">Tuition, six years</span>{r.six}</span>
                  <svg className="d-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                <div className="d-more" id={panelId} inert={!on}>
                  <div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px,100%), 1fr))", gap: "24px 56px", alignItems: "center", padding: "20px 20px 36px" }}>
                      <div style={{ display: "flex", justifyContent: "center", padding: "14px 0" }}>
                        {mounted.has(r.name) && (
                          <Image className="d-sheet" src={r.sheet} alt={r.alt} width={SHEET_W} height={SHEET_H} sizes="300px" style={{ display: "block", width: "100%", height: "auto", maxWidth: "300px", borderRadius: "10px", border: "1px solid #E3E8F3", boxShadow: "0 26px 44px -24px rgba(11,22,64,.65)" }} />
                        )}
                      </div>
                      <div>
                        <p style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "24px", fontWeight: "700", letterSpacing: "-0.015em", lineHeight: "1.15" }}>The printed fee sheet</p>
                        <p style={{ margin: "10px 0 0", maxWidth: "420px", fontSize: "16px", lineHeight: "1.55", color: "#3B4775" }}>{r.note}</p>
                        <p style={{ margin: "10px 0 0", maxWidth: "420px", fontSize: "14px", lineHeight: "1.5", color: "#3B4775" }}>Our office has moved to Sector 142, Noida. The address printed on this sheet is the old one.</p>
                        <Button href={waLink(universityMessage(r.name))} external variant="secondary" arrow style={{ marginTop: "20px", minHeight: "50px", padding: "0 24px", fontSize: "16px" }}>
                          Ask about this university
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* A visual aid beside the rows; the rows themselves stay the way to each sheet. */}
        <div className={`d-feepane${shown && openRow === shown.name ? " open" : ""}`} aria-hidden="true">
          <button type="button" tabIndex={-1} className="d-feepane-sheet" onClick={() => shown && openRow !== shown.name && toggle(shown.name)}>
            {canPreview &&
              rows
                .filter((u) => u === shown || seen.has(u.name))
                .map((u) => <Image key={u.name} className={u === shown ? "on" : undefined} src={u.sheet} alt="" width={SHEET_W} height={SHEET_H} sizes="220px" />)}
          </button>
          <p className="d-feepane-name">{shown?.name}</p>
          <p className="d-feepane-note">{shown && openRow === shown.name ? "Open in the list." : "The printed sheet. Open the row to read it whole."}</p>
        </div>
        </div>
        {collapsed && (
          <div style={{ marginTop: "22px", display: "flex", justifyContent: "center" }}>
            <button type="button" className="d-chip" onClick={() => setAll(true)}>Show all sixteen</button>
          </div>
        )}
        <FeeCompare onOpenSheet={openSheet} />
        <p style={{ margin: "24px 0 0", maxWidth: "760px", fontSize: "15px", lineHeight: "1.6", color: "#3B4775" }}>Medical insurance, the medical check-up, visa extension, biometrics and translation of documents are paid at actual cost. That amount is printed on each fee sheet.</p>
      </div>
    </section>
  );
}
