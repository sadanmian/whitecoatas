"use client";

import { useState } from "react";
import ArrowSwap, { Check } from "@/components/site/ArrowSwap";
import { COUNTRY_OPTIONS } from "@/lib/content/countries";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_DISPLAY } from "@/lib/content/site";
import { callbackMessage, waLink } from "@/lib/whatsapp";
import { MailIcon, PinIcon, WhatsAppIcon } from "@/components/site/Icons";
import CopyButton from "@/components/site/CopyButton";

// #contact (tint). The call-back form has no backend: submitting opens WhatsApp with the
// details typed in (PLAN.md section 6.3).

const LABEL = { display: "block", marginBottom: "6px", fontSize: "14px", fontWeight: "500" };
const ERROR = { margin: "6px 0 0", fontSize: "14px", lineHeight: "1.4", color: "#C2452D" };

// 10 digits after removing spaces and an optional +91.
function phoneDigits(v) {
  return v.replace(/\s+/g, "").replace(/^\+91/, "");
}

export default function Contact() {
  const [values, setValues] = useState({ name: "", phone: "", score: "", country: COUNTRY_OPTIONS[0] });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => {
    const v = e.target.value;
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((s) => ({ ...s, [k]: undefined }));
  };

  const send = (e) => {
    e.preventDefault();
    const name = values.name.trim();
    const phone = values.phone.trim();
    const next = {};
    if (!name) next.name = "Enter your name.";
    if (!/^\d{10}$/.test(phoneDigits(phone))) next.phone = "Enter a 10-digit phone number.";
    setErrors(next);
    if (next.name || next.phone) {
      document.getElementById(next.name ? "d-name" : "d-phone")?.focus();
      return;
    }
    const message = callbackMessage({ name, phone, score: values.score.trim(), country: values.country });
    window.open(waLink(message), "_blank", "noopener");
    setSent(true);
  };

  return (
    <section id="contact" style={{ background: "#F5F7FC", borderTop: "1px solid #E3E8F3" }}>
      <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "clamp(56px,7vw,88px) 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px,100%), 1fr))", gap: "clamp(36px,5vw,88px)", alignItems: "start" }}>
        <div>
          <h2 style={{ margin: "0", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(44px,5.6vw,76px)", fontWeight: "800", letterSpacing: "-0.035em", lineHeight: "0.96" }}>Send your NEET score.</h2>
          <p style={{ margin: "20px 0 0", maxWidth: "460px", fontSize: "18px", lineHeight: "1.55", color: "#3B4775" }}>We reply with a shortlist and the fee sheet for each university on it.</p>
          <div style={{ marginTop: "28px", display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <a href={PHONE_TEL} style={{ display: "inline-block", fontFamily: "var(--font-bricolage), system-ui, sans-serif", fontSize: "clamp(30px,3.4vw,44px)", fontWeight: "700", letterSpacing: "-0.02em", color: "#1B4DBE", textDecoration: "none", fontVariantNumeric: "tabular-nums" }}>{PHONE_DISPLAY}</a>
          <CopyButton value={PHONE_DISPLAY.replace(/\s+/g, "")} label="Phone number" />
          </div>
          <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "16px", lineHeight: "1.5", color: "#3B4775" }}>
            <a href={waLink()} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", gap: "10px", alignSelf: "flex-start", fontVariantNumeric: "tabular-nums" }}><WhatsAppIcon size={18} color="#1B4DBE" />WhatsApp {WHATSAPP_DISPLAY}</a>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", alignSelf: "flex-start", maxWidth: "100%" }}><a href={`mailto:${EMAIL}`} style={{ display: "inline-flex", alignItems: "center", gap: "10px", minWidth: "0", overflowWrap: "anywhere" }}><MailIcon size={18} color="#1B4DBE" />{EMAIL}</a><CopyButton value={EMAIL} label="Email address" /></span>
            <span style={{ display: "flex", gap: "10px" }}><PinIcon size={18} color="#1B4DBE" style={{ marginTop: "3px" }} />Pinnacle Tower, Plot No. 8, Sector 142, Noida 201304. Monday to Saturday, 11 AM to 6 PM.</span>
          </div>
        </div>
        <form onSubmit={send} noValidate style={{ padding: "clamp(24px,3vw,40px)", background: "#fff", border: "1px solid #E3E8F3", borderRadius: "28px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px,100%), 1fr))", gap: "18px 20px" }}>
          <div>
            <label htmlFor="d-name" style={LABEL}>Your name</label>
            <input id="d-name" className="d-in" type="text" autoComplete="name" value={values.name} onChange={set("name")} aria-required="true" aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "d-name-err" : undefined} />
            {errors.name && <p id="d-name-err" style={ERROR}>{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="d-phone" style={LABEL}>Phone number</label>
            <input id="d-phone" className="d-in" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} aria-required="true" aria-invalid={errors.phone ? true : undefined} aria-describedby={errors.phone ? "d-phone-err" : undefined} />
            {errors.phone && <p id="d-phone-err" style={ERROR}>{errors.phone}</p>}
          </div>
          <div>
            <label htmlFor="d-neet" style={LABEL}>NEET score</label>
            <input id="d-neet" className="d-in" type="text" inputMode="numeric" value={values.score} onChange={set("score")} />
          </div>
          <div>
            <label htmlFor="d-country" style={LABEL}>Preferred country</label>
            <select id="d-country" className="d-in" value={values.country} onChange={set("country")}>
              {COUNTRY_OPTIONS.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>
          <div className="d-wa-preview" style={{ gridColumn: "1 / -1" }}>
            <p className="d-wa-head"><WhatsAppIcon size={16} />The message WhatsApp will open with</p>
            <p className="d-wa-bubble" aria-live="off">
              {callbackMessage({ name: values.name.trim(), phone: values.phone.trim(), score: values.score.trim(), country: values.country })
                .split("\n")
                .map((line) => (
                  <span key={line.split(":")[0]} className="d-wa-line">{line}</span>
                ))}
            </p>
          </div>
          <div style={{ gridColumn: "1 / -1", display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }}>
            <button type="submit" className="d-btn" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "56px", padding: "0 28px", border: "0", borderRadius: "999px", background: "#FF5B3A", color: "#0B1640", font: "600 17px var(--font-instrument), system-ui, sans-serif", cursor: "pointer" }}>
              Request a call back
              {sent ? <Check /> : <ArrowSwap />}
            </button>
            <span role="status" style={{ fontSize: "15px", color: "#3B4775" }}>{sent ? "WhatsApp is opening with your details. Press send there." : ""}</span>
          </div>
        </form>
      </div>
    </section>
  );
}
