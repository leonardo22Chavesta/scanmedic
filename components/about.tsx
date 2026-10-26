import Image from "next/image";
import { Eye, Target } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const pillars = [
  {
    icon: Target,
    title: "Misión",
    text: "Otorgar un servicio de primera calidad, con diagnósticos precisos y de alta confiabilidad para nuestros pacientes y médicos referentes, a través de un staff de profesionales y tecnología de primer nivel.",
  },
  {
    icon: Eye,
    title: "Visión",
    text: "Que nos reconozcan como un centro especializado en diagnóstico por imágenes, a través de la más alta tecnología para satisfacer la demanda requerida a precios competitivos.",
  },
];

export function About() {
  return (
    <section id="nosotros" className="scroll-mt-20 bg-white py-16 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <RevealGroup className="grid grid-cols-5 grid-rows-[auto_auto] gap-4" stagger={0.15}>
          <RevealItem from="scale" className="relative col-span-5 aspect-[16/10] overflow-hidden rounded-xl">
            <Image
              src="/images/nosotros-2.webp"
              alt="Equipo médico de Scan Medic frente a la sede"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </RevealItem>
          <RevealItem from="left" className="relative col-span-3 aspect-[4/3] overflow-hidden rounded-xl">
            <Image src="/images/bienvenido.webp" alt="Recepción de Scan Medic" fill sizes="(min-width: 1024px) 27vw, 60vw" className="object-cover" />
          </RevealItem>
          <RevealItem from="right" className="col-span-2 flex flex-col justify-center rounded-xl bg-brand p-6 text-white">
            <p className="font-display text-4xl">+15</p>
            <p className="mt-2 text-sm leading-snug text-white/80">años cuidando tu diagnóstico</p>
          </RevealItem>
        </RevealGroup>

        <div>
          <SectionHeading
            eyebrow="Nosotros"
            title="Rapidez, seguridad y confianza"
            text="Somos un Centro de Resonancia Magnética con más de 15 años de experiencia, conformado por un staff médico altamente calificado, equipos top y un resonador de 1.5T que permite obtener imágenes con excelente definición y acortar los tiempos de estudio."
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-base leading-relaxed text-muted">
            Trabajamos con un resonador Siemens de alto campo que nos permite realizar estudios anatómicos con gran nitidez y de manera
            confortable.
            </p>
          </Reveal>

          <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-2" stagger={0.15}>
            {pillars.map(({ icon: Icon, title, text }) => (
              <RevealItem as="article" key={title} className="rounded-[1.5rem] border border-slate-200/70 bg-ice p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-teal-deep">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
