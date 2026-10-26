import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { reasons, technology } from "@/lib/content";

export function WhyChooseUs() {
  return (
    <section id="por-que-elegirnos" className="scroll-mt-20 bg-white py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="¿Por qué elegirnos?"
              title="Nuestro servicio"
              text="Una experiencia pensada para que tu estudio sea cómodo, rápido y confiable de principio a fin."
            />
            <RevealGroup as="ul" className="mt-10 space-y-4" stagger={0.08}>
              {reasons.map((reason) => (
                <RevealItem as="li" from="left" key={reason} className="flex gap-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal/40 text-brand">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-base leading-relaxed text-ink">{reason}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal from="scale" className="relative min-h-[360px] overflow-hidden rounded-xl">
            <Image
              src="/images/cabeza-1.webp"
              alt="Antenas dedicadas del resonador Siemens para cabeza y rodilla"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 via-navy/40 to-transparent p-8 pt-24 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Siemens Aera 48 · 1.5T</p>
              <p className="mt-3 max-w-md font-display text-2xl leading-snug">
                A diferencia de otros resonadores, contamos con la tecnología Quiet Suite.
              </p>
            </div>
          </Reveal>
        </div>

        <RevealGroup className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.12}>
          {technology.map((item, index) => (
            <RevealItem as="article" key={item.title} className="rounded-[1.5rem] border border-slate-200/70 bg-ice p-6">
              <span className="font-display text-sm text-teal-deep">0{index + 1}</span>
              <h3 className="mt-4 text-lg font-bold text-navy">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
