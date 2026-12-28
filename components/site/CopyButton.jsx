"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

// A small round button that copies a value (phone number, email) and shows a tick for a
// moment. The result is announced to screen readers.
export default function CopyButton({ value, label, tone = "light" }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button type="button" className={`d-copy${tone === "dark" ? " dark" : ""}${copied ? " on" : ""}`} onClick={copy} aria-label={copied ? `${label} copied` : `Copy ${label}`}>
        {copied ? <CheckIcon size={18} /> : <CopyIcon size={18} />}
      </button>
      <span role="status" className="d-sr">{copied ? `${label} copied` : ""}</span>
    </>
  );
}
