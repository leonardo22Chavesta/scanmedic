import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";

const BEAT = 240;
const HEIGHT = 160;

// One heartbeat: baseline, P wave, QRS spike and T wave.
function beat(x: number) {
  return [
    `L${x + 40} 100`,
    `Q${x + 50} 86 ${x + 60} 100`,
    `L${x + 82} 100`,
    `L${x + 90} 110`,
    `L${x + 100} 14`,
    `L${x + 111} 152`,
    `L${x + 119} 100`,
    `L${x + 142} 100`,
    `Q${x + 162} 76 ${x + 182} 100`,
    `L${x + BEAT} 100`,
  ].join("");
}

export function ecgPath(beats: number) {
  return `M0 100${Array.from({ length: beats }, (_, i) => beat(i * BEAT)).join("")}`;
}

type EcgLineProps = {
  beats?: number;
  delay?: number;
  className?: string;
};

/** Heart-monitor line: draws itself once, then a glowing pulse travels along it. */
export function EcgLine({ beats = 6, delay = 0, className }: EcgLineProps) {
  const d = ecgPath(beats);

  return (
    <svg
      viewBox={`0 0 ${beats * BEAT} ${HEIGHT}`}
      preserveAspectRatio="none"
      className={cn("block w-full overflow-visible", className)}
      style={{ "--ecg-delay": `${delay}s` } as CSSProperties}
      aria-hidden="true"
    >
      <path
        d={d}
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeOpacity={0.35}
        strokeWidth={1.5}
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        className="ecg-draw"
      />
      <g className="ecg-glow">
        <path
          d={d}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="ecg-pulse"
        />
      </g>
    </svg>
  );
}
