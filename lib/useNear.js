"use client";

import { useEffect, useState } from "react";

// True once the element is within `margin` of the viewport, and stays true. Used to hold
// back images the visitor cannot see yet without the late "blank card" of native lazy
// loading inside sideways-moving or stacked layouts.
export default function useNear(ref, margin = "600px") {
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (near) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: margin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin, near]);

  return near;
}
