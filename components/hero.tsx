"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Volume2 } from "lucide-react";
import { Button } from "@/components/button";
import { useBooking } from "@/components/booking-provider";
import { EcgLine } from "@/components/ecg-line";
import { stats } from "@/lib/content";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { openBooking } = useBooking();
  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
  };

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-navy text-white">
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ scale: 1.18 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease: EASE }}
      >
        <Image
          src="/images/fotos/scan-medic-104.webp"
          alt="Resonador Siemens MAGNETOM Aera de Scan Medic"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[70%_center]"
        />
      </motion.div>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-navy/95 via-navy/80 to-navy/65 lg:bg-gradient-to-r lg:from-navy lg:from-0% lg:via-navy/80 lg:via-50% lg:to-navy/10"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-navy/90 to-transparent" aria-hidden="true" />

      <motion.div
        className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col justify-center px-4 py-6 sm:px-6 sm:py-10 lg:py-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={item}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-teal backdrop-blur sm:px-4 sm:text-xs"
        >
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rose" />
          </span>
          Resonancia Magnética · Santiago de Surco, Lima
        </motion.p>
        <motion.h1 variants={item} className="mt-3 max-w-2xl font-display text-[2rem] leading-[1.08] sm:mt-5 sm:text-6xl lg:max-w-4xl">
          Un diagnóstico <span className="text-teal">eficaz</span> y preciso
        </motion.h1>
        <motion.p variants={item} className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 max-sm:[@media(max-height:600px)]:hidden sm:mt-5 sm:text-lg">
          <span className="sm:hidden">Expertos en Resonancia Magnética con un resonador Siemens de 1.5T, ideal para pacientes claustrofóbicos, adultos mayores y niños.</span>
          <span className="hidden sm:inline">
            Ponemos a tu disposición al mejor equipo de profesionales expertos en Resonancia Magnética, con un resonador Siemens de 1.5T
            ideal para pacientes claustrofóbicos, adultos mayores y niños.
          </span>
        </motion.p>
        <motion.div variants={item} className="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:flex">
          <Button variant="light" className="px-4 sm:px-6" onClick={() => openBooking()}>
            Reservar cita
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            className="border border-white/30 bg-white/5 px-4 text-white backdrop-blur hover:bg-white/15 sm:px-6"
            onClick={() => document.getElementById("examenes")?.scrollIntoView()}
          >
            Ver exámenes
          </Button>
        </motion.div>

        <motion.div variants={item} className="-mx-4 mt-3 text-teal sm:-mx-6 sm:mt-6 lg:mr-[-20vw]">
          <EcgLine beats={3} delay={0.5} className="h-10 drop-shadow-[0_0_10px_rgba(173,211,217,0.6)] sm:hidden" />
          <EcgLine beats={7} delay={0.5} className="hidden h-20 drop-shadow-[0_0_10px_rgba(173,211,217,0.6)] sm:block" />
        </motion.div>

        <div className="mt-2 flex flex-col gap-6 sm:mt-4 lg:flex-row lg:items-end lg:justify-between">
          <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 sm:gap-6 lg:max-w-2xl">
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={item}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-xl sm:text-2xl">{stat.value}</dd>
                <dd className="mt-0.5 text-[11px] leading-snug text-white/70 sm:mt-1 sm:text-xs">{stat.label}</dd>
              </motion.div>
            ))}
          </dl>

          <motion.div
            variants={item}
            className="hidden w-fit items-center gap-4 rounded-xl border border-white/15 bg-white/10 p-4 pr-6 backdrop-blur-md sm:flex"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/30 text-teal">
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold">Tecnología Quiet Suite</p>
              <p className="text-xs text-white/70">Hasta 99% menos ruido</p>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
