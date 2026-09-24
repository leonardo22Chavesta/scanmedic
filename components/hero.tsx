"use client";

import Image from "next/image";
import { ArrowRight, Volume2 } from "lucide-react";
import { Button } from "@/components/button";
import { useBooking } from "@/components/booking-provider";
import { stats } from "@/lib/content";

export function Hero() {
  const { openBooking } = useBooking();

  return (
    <section id="inicio" className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-teal/25 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-12 sm:px-6 lg:static lg:grid-cols-2 lg:pb-28 lg:pt-20">
        <div className="rise relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full bg-ice px-4 py-1.5 text-xs font-semibold text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-rose" aria-hidden="true" />
            Resonancia Magnética · Santiago de Surco, Lima
          </p>
          <h1 className="mt-6 font-display text-4xl leading-[1.1] text-navy sm:text-6xl">
            Un diagnóstico <span className="text-teal-deep">eficaz</span> y preciso
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Ponemos a tu disposición al mejor equipo de profesionales expertos en Resonancia Magnética, con un resonador Siemens de 1.5T
            ideal para pacientes claustrofóbicos, adultos mayores y niños.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => openBooking()}>
              Reservar cita
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="secondary" onClick={() => document.getElementById("examenes")?.scrollIntoView()}>
              Ver exámenes
            </Button>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-slate-100 pt-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-2xl text-navy">{stat.value}</dd>
                <dd className="mt-1 text-xs leading-snug text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative -mx-4 aspect-[16/10] sm:-mx-6 lg:absolute lg:right-0 lg:top-0 lg:mx-0 lg:aspect-auto lg:h-[86%] lg:w-[54%]">
          <div className="absolute inset-0 mask-b-from-85% max-lg:mask-t-from-92% lg:mask-b-from-80% lg:mask-l-from-72%">
            <Image
              src="/images/hero-siemens.jpg"
              alt="Tecnólogo de Scan Medic preparando a un paciente en el resonador Siemens"
              fill
              priority
              sizes="(min-width: 1024px) 54vw, 100vw"
              className="object-cover object-[35%_top] saturate-[1.08] contrast-[1.03]"
            />
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-4 rounded-xl bg-white/90 p-4 pr-6 shadow-[0_20px_50px_-20px_rgba(46,56,88,0.35)] backdrop-blur sm:left-6 lg:bottom-6 lg:left-auto lg:right-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/40 text-brand">
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-navy">Tecnología Quiet Suite</p>
              <p className="text-xs text-muted">Hasta 99% menos ruido</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
