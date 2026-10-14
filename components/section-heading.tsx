import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, text, align = "left" }: SectionHeadingProps) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-deep",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-px w-6 bg-teal-deep" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-[2.6rem]">{title}</h2>
      {text ? <p className="mt-4 text-base leading-relaxed text-muted">{text}</p> : null}
    </Reveal>
  );
}
