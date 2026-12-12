"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  from: number;
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
};

const DURATION = 2000;

const format = (value: number, decimals: number) =>
  value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

// Equivalente aproximado de la curva [0.22, 1, 0.36, 1]: arranca rápido y frena al final.
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/** Counts from `from` to `to` the first time the number scrolls into view. */
export function CountUp({ from, to, decimals = 0, prefix = "", suffix = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / DURATION, 1);
          setValue(from + (to - from) * easeOut(t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [from, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {format(value, decimals)}
      {suffix}
    </span>
  );
}
