"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { cn } from "@/lib/cn";

type LandingFaqProps = {
  items: { question: string; answer: string }[];
};

export function LandingFaq({ items }: LandingFaqProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <RevealGroup className="space-y-3" stagger={0.08}>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <RevealItem
            key={item.question}
            className={cn(
              "rounded-2xl border bg-white transition-colors duration-300",
              isOpen ? "border-teal-deep shadow-[0_18px_40px_-24px_rgba(46,56,88,0.45)]" : "border-slate-200",
            )}
          >
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left sm:px-7"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className="text-base font-bold text-navy sm:text-lg">{item.question}</span>
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                    isOpen ? "rotate-45 border-brand bg-brand text-white" : "border-slate-200 text-brand",
                  )}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-6 text-[15px] leading-relaxed text-muted sm:px-7">{item.answer}</p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}
