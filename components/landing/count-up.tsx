"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

type CountUpProps = {
  from: number;
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
};

const format = (value: number, decimals: number) =>
  value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Counts from `from` to `to` the first time the number scrolls into view. */
export function CountUp({ from, to, decimals = 0, prefix = "", suffix = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(from, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: setValue });
    return () => controls.stop();
  }, [inView, from, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {format(value, decimals)}
      {suffix}
    </span>
  );
}
