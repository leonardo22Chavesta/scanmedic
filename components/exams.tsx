"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, MousePointerClick } from "lucide-react";
import { BodyMap } from "@/components/body-map";
import { Button } from "@/components/button";
import { useBooking } from "@/components/booking-provider";
import { SectionHeading } from "@/components/section-heading";
import { extraServices, findZone, zones, type ZoneId } from "@/lib/content";
import { cn } from "@/lib/cn";

export function Exams() {
  const { openBooking } = useBooking();
  const [active, setActive] = useState<ZoneId>("torax");
  const [hovered, setHovered] = useState<ZoneId | null>(null);
  const zone = findZone(active);
  const preview = hovered ? findZone(hovered) : zone;

  return (
    <section id="examenes" className="scroll-mt-20 bg-ice py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          align="center"
          eyebrow="Exámenes"
          title="Exámenes por secciones"
          text="Realizamos exámenes a todas las partes del cuerpo con antenas dedicadas para cada zona. Selecciona la parte del cuerpo que deseas examinar."
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="dot-grid relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white">
            <div className="flex items-center justify-between px-6 pt-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-navy shadow-sm ring-1 ring-slate-200">
                <span className="h-2 w-2 rounded-full bg-rose" aria-hidden="true" />
                {preview.label}
              </span>
              <span className="hidden items-center gap-1.5 text-xs text-muted sm:inline-flex">
                <MousePointerClick className="h-3.5 w-3.5" aria-hidden="true" />
                Toca una zona
              </span>
            </div>
            <div className="flex h-[520px] items-center justify-center px-6 py-6 sm:h-[620px]">
              <BodyMap active={active} onSelect={setActive} onHover={setHovered} />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Zonas del cuerpo">
              {zones.map((item) => {
                const selected = item.id === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActive(item.id)}
                    onMouseEnter={() => setHovered(item.id)}
                    onMouseLeave={() => setHovered(null)}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
                      selected
                        ? "border-brand bg-brand text-white"
                        : "border-slate-200 bg-white text-navy hover:border-teal-deep hover:bg-teal/20",
                    )}
                  >
                    {item.short}
                  </button>
                );
              })}
            </div>

            <div className="relative flex-1 overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white p-6 sm:p-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={zone.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  role="tabpanel"
                  aria-live="polite"
                >
                  <div className="flex items-start gap-5">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-teal/25">
                      <Image src={zone.image} alt="" fill sizes="80px" className="object-cover mix-blend-multiply" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose">Resonancia magnética</p>
                      <h3 className="mt-2 font-display text-2xl text-navy sm:text-3xl">{zone.label}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{zone.description}</p>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-b border-slate-100 pb-3">
                    <p className="text-sm font-semibold text-navy">Estudios disponibles</p>
                    <span className="rounded-full bg-ice px-3 py-1 text-xs font-bold text-brand">{zone.studies.length}</span>
                  </div>
                  <ul className="grid gap-x-8 sm:grid-cols-2">
                    {zone.studies.map((study) => (
                      <li key={study} className="flex items-center gap-3 border-b border-slate-100 py-3 text-sm text-ink">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-deep" aria-hidden="true" />
                        {study}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button onClick={() => openBooking({ study: `${zone.label} · ${zone.studies[0]}` })}>
                  Cotizar examen de {zone.short.toLowerCase()}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <p className="text-xs text-muted">El protocolo final lo define el médico radiólogo.</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-[2rem] border border-slate-200/70 bg-white px-6 py-4">
              <span className="mr-2 text-xs font-bold uppercase tracking-[0.2em] text-teal-deep">Servicios adicionales</span>
              {extraServices.map((service) => (
                <span key={service} className="rounded-full bg-ice px-3 py-1 text-xs font-semibold text-navy">
                  {service}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
