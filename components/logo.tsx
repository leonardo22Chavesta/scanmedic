import { cn } from "@/lib/cn";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const at = (radius: number, offset: number, fn: (value: number) => number) => (20 + fn(angle + offset) * radius).toFixed(2);
          return (
            <g key={i}>
              <circle cx={at(16, 0, Math.cos)} cy={at(16, 0, Math.sin)} r="2.1" fill={light ? "#add3d9" : "#86babf"} />
              <circle cx={at(10, 0.26, Math.cos)} cy={at(10, 0.26, Math.sin)} r="1.6" fill={light ? "#ffffff" : "#4b5a84"} />
            </g>
          );
        })}
      </svg>
      <span className={cn("whitespace-nowrap font-display text-xl tracking-tight", light ? "text-white" : "text-navy")}>Scan Medic</span>
    </span>
  );
}
