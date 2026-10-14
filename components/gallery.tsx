"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { gallery } from "@/lib/content";

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    if (index === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIndex(null);
      if (event.key === "ArrowRight") setIndex((value) => (value === null ? value : (value + 1) % gallery.length));
      if (event.key === "ArrowLeft") setIndex((value) => (value === null ? value : (value - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index]);

  const current = index === null ? null : gallery[index];

  return (
    <section id="nuestro-trabajo" className="scroll-mt-20 bg-ice py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Nuestro trabajo"
            title="Conoce nuestras instalaciones"
            text="Equipos de última generación, un staff comprometido y espacios diseñados para tu comodidad."
          />
        </div>

        <RevealGroup className="mt-10 grid grid-cols-2 auto-rows-[140px] gap-3 sm:mt-12 sm:auto-rows-[240px] sm:gap-4 lg:grid-cols-4" stagger={0.1}>
          {gallery.map((item, i) => (
            <RevealItem key={item.src} from="scale" className={item.span}>
              <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative h-full w-full overflow-hidden rounded-xl bg-white"
              aria-label={`Ampliar: ${item.alt}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className={`object-cover ${item.position} transition-transform duration-700 group-hover:scale-105`}
              />
              <span className="absolute inset-0 bg-navy/0 transition-colors duration-300 group-hover:bg-navy/25" />
              <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
              </button>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <AnimatePresence>
        {current ? (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
          >
            <motion.div
              key={current.src}
              initial={{ scale: 0.97, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden rounded-xl"
              onClick={(event) => event.stopPropagation()}
            >
              <Image src={current.src} alt={current.alt} fill sizes="90vw" className="object-contain" />
            </motion.div>
            <button
              type="button"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy"
              onClick={() => setIndex(null)}
              aria-label="Cerrar"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy"
              onClick={(event) => {
                event.stopPropagation();
                setIndex((value) => (value === null ? value : (value - 1 + gallery.length) % gallery.length));
              }}
              aria-label="Anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy"
              onClick={(event) => {
                event.stopPropagation();
                setIndex((value) => (value === null ? value : (value + 1) % gallery.length));
              }}
              aria-label="Siguiente"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
