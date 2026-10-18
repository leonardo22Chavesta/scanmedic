import Image from "next/image";
import { ArrowRight, Check, Star } from "lucide-react";
import { EcgLine } from "@/components/ecg-line";
import { Logo } from "@/components/logo";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { CountUp } from "@/components/landing/count-up";
import { LandingFaq } from "@/components/landing/landing-faq";
import { cn } from "@/lib/cn";
import { partners } from "@/lib/content";
import { VIDEO_EMBED_URL, WHATSAPP_URL, faqsFor, landingCopy as copy, locationPointsFor, type Landing } from "@/lib/landings";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.31-1.96 1.36-.5.05-1.13.07-1.83-.11a16.6 16.6 0 0 1-1.65-.61c-2.91-1.26-4.81-4.18-4.95-4.38-.15-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.2-.15.32-.29.49-.15.17-.31.39-.44.52-.15.15-.3.3-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.14.46.12.63-.08.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.7.8 1.99.95.29.14.48.22.55.34.08.12.08.68-.16 1.36Z" />
    </svg>
  );
}

type CtaProps = {
  children: React.ReactNode;
  variant?: "primary" | "light" | "teal";
  className?: string;
};

function Cta({ children, variant = "primary", className }: CtaProps) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-bold shadow-lg transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep sm:text-base",
        variant === "primary" && "bg-brand text-white shadow-brand/25 hover:bg-navy",
        variant === "light" && "bg-white text-navy shadow-black/10 hover:bg-teal",
        variant === "teal" && "bg-teal text-navy shadow-teal/30 hover:bg-white",
        className,
      )}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </a>
  );
}

function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("flex gap-0.5 text-amber-400", className)} aria-label="5 de 5 estrellas" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
      ))}
    </span>
  );
}

function CheckList({ items, tone = "light", className }: { items: string[]; tone?: "light" | "dark"; className?: string }) {
  return (
    <ul className={cn("space-y-3.5", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className={cn(
              "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
              tone === "dark" ? "bg-teal text-navy" : "bg-teal/25 text-brand",
            )}
          >
            <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
          </span>
          <span className={cn("leading-relaxed", tone === "dark" ? "text-white/90" : "text-ink")}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={cn("inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]", light ? "text-teal" : "text-teal-deep")}>
      <span className={cn("h-px w-6", light ? "bg-teal" : "bg-teal-deep")} aria-hidden="true" />
      {children}
    </p>
  );
}

export function LandingPage({ landing }: { landing: Landing }) {
  const loop = [...partners, ...partners];

  return (
    <>
      <main id="contenido">
        {/* Portada con barra superior transparente */}
        <section className="relative isolate overflow-hidden bg-navy text-white">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/fotos/scan-medic-104.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[70%_center]"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy via-navy/90 to-brand/80" aria-hidden="true" />
          <div className="absolute -right-32 top-1/4 -z-10 h-96 w-96 rounded-full bg-teal/20 blur-3xl" aria-hidden="true" />

          <header className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pt-5 sm:px-6 sm:pt-7">
            <span className="[&_svg]:h-7 [&_svg]:w-7 [&>span]:gap-2 [&_span_span]:text-lg sm:[&_svg]:h-9 sm:[&_svg]:w-9 sm:[&_span_span]:text-xl">
              <Logo light />
            </span>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-3 py-2 text-[11px] min-[380px]:px-4 min-[380px]:py-2.5 min-[380px]:text-xs font-bold text-white backdrop-blur transition-colors hover:bg-teal hover:text-navy sm:px-6 sm:py-3 sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {copy.headerCta}
            </a>
          </header>

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-32 pt-12 sm:px-6 sm:pb-40 sm:pt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-44 lg:pt-20">
            <div>
              <Reveal>
                <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 py-1.5 pl-2 pr-4 backdrop-blur">
                  <Stars />
                  <span className="text-xs font-semibold text-white/90 sm:text-sm">{copy.heroProof}</span>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-6 font-display text-[2.15rem] leading-[1.1] sm:text-5xl lg:text-[3.3rem]">{landing.title}</h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{copy.heroText}</p>
              </Reveal>
              <Reveal delay={0.24}>
                <CheckList items={copy.heroPoints} tone="dark" className="mt-7 sm:text-lg" />
              </Reveal>
              <Reveal delay={0.32}>
                <Cta variant="teal" className="mt-9 w-full sm:w-auto">
                  {copy.cta}
                </Cta>
              </Reveal>
            </div>

            <Reveal from="right" delay={0.2} className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-teal/50 via-white/10 to-rose/40 blur-sm sm:-inset-4" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[1.6rem] bg-navy shadow-2xl shadow-black/40 ring-1 ring-white/20">
                <div className="aspect-video">
                  <iframe
                    src={VIDEO_EMBED_URL}
                    title={landing.title}
                    className="h-full w-full"
                    allow="fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                    referrerPolicy="strict-origin-when-cross-origin"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-16 -z-10 text-teal sm:bottom-20" aria-hidden="true">
            <EcgLine beats={4} delay={0.6} className="h-10 opacity-50 sm:hidden" />
            <EcgLine beats={8} delay={0.6} className="hidden h-16 opacity-50 sm:block" />
          </div>
        </section>

        {/* Contadores */}
        <section className="relative z-10 -mt-20 px-4 sm:-mt-24 sm:px-6">
          <Reveal from="scale" className="mx-auto max-w-5xl">
            <dl className="grid grid-cols-2 divide-slate-100 rounded-3xl bg-white p-2 shadow-[0_30px_60px_-30px_rgba(46,56,88,0.45)] ring-1 ring-slate-100 md:grid-cols-4 md:divide-x">
              {copy.counters.map((counter) => (
                <div key={counter.label} className="flex flex-col-reverse items-center px-3 py-6 text-center sm:py-8">
                  <dt className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted sm:text-sm">{counter.label}</dt>
                  <dd className="font-display text-3xl text-navy sm:text-[2.6rem]">
                    <CountUp {...counter} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        {/* ¿Te preocupa...? */}
        <section className="px-4 pt-16 sm:px-6 sm:pt-24">
          <Reveal className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand">
            <Image
              src="/images/fotos/scan-medic-81.jpg"
              alt=""
              fill
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="-z-10 object-cover object-[45%_70%] opacity-30 mix-blend-luminosity"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 to-brand/70" aria-hidden="true" />
            <div className="flex min-h-[260px] flex-col items-center justify-center px-6 py-14 text-center sm:min-h-[320px]">
              <h2 className="max-w-3xl font-display text-3xl leading-tight text-white sm:text-5xl">{copy.worry}</h2>
              <span className="mt-6 h-1 w-20 rounded-full bg-teal" aria-hidden="true" />
            </div>
          </Reveal>
        </section>

        {/* Así hacemos la diferencia */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
            <div>
              <Reveal>
                <h2 className="font-display text-3xl leading-tight text-navy sm:text-[2.6rem]">{copy.differenceTitle}</h2>
              </Reveal>
              <RevealGroup as="ul" className="mt-8 space-y-3">
                {copy.differencePoints.map((point, i) => (
                  <RevealItem
                    as="li"
                    key={point}
                    className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-ice/60 p-4 transition-colors hover:border-teal hover:bg-white"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand font-display text-sm text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="pt-1.5 leading-relaxed text-ink">{point}</span>
                  </RevealItem>
                ))}
              </RevealGroup>
              <Reveal delay={0.1}>
                <Cta className="mt-9 w-full sm:w-auto">{copy.cta}</Cta>
              </Reveal>
            </div>
            <Reveal from="right" className="relative">
              <div className="absolute -right-2 -top-2 h-full w-full rounded-[2rem] bg-teal/40 sm:-right-6 sm:-top-6" aria-hidden="true" />
              <div className="dot-grid absolute -bottom-6 -left-6 hidden h-32 w-32 rounded-2xl sm:block" aria-hidden="true" />
              <div className="relative aspect-[570/440] overflow-hidden rounded-[2rem] shadow-xl">
                <Image
                  src="/images/landing/resonancia-rodilla-scan-medic.webp"
                  alt="resonancia rodilla scan medic"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Especialidades */}
        <section className="bg-ice py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl leading-tight text-navy sm:text-[2.6rem]">{copy.specialtiesTitle}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{copy.specialtiesText}</p>
            </Reveal>
            <RevealGroup className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4">
              {copy.specialties.map((item) => (
                <RevealItem
                  as="article"
                  key={item.title}
                  className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-4 transition-all sm:p-6 duration-300 hover:-translate-y-1 hover:border-teal hover:shadow-[0_24px_50px_-28px_rgba(46,56,88,0.5)]"
                >
                  <div className="relative mx-auto aspect-square w-24 transition-transform sm:w-40 duration-500 group-hover:scale-105">
                    <div className="absolute inset-4 rounded-full bg-teal/25" aria-hidden="true" />
                    <Image src={item.image} alt="" fill sizes="(min-width: 640px) 160px, 96px" className="object-contain" />
                  </div>
                  <h3 className="mt-3 font-display text-lg text-navy sm:mt-5 sm:text-2xl">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted sm:mt-2 sm:text-sm">{item.items.join(" ")}</p>
                </RevealItem>
              ))}
            </RevealGroup>
            <Reveal className="mt-12 flex justify-center">
              <Cta className="w-full sm:w-auto">{copy.cta}</Cta>
            </Reveal>
          </div>
        </section>

        {/* Acreditaciones / ¿Por qué elegirnos? */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
            <Reveal from="left" className="relative order-last lg:order-first">
              <div className="relative aspect-[570/440] overflow-hidden rounded-[2rem] shadow-xl">
                <Image
                  src="/images/landing/scan-medic-resonancia.webp"
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 left-1/2 flex w-[90%] -translate-x-1/2 items-center justify-around gap-3 rounded-2xl bg-white px-4 py-3 sm:w-[85%] sm:gap-6 sm:px-6 sm:py-4 shadow-[0_20px_40px_-20px_rgba(46,56,88,0.45)] ring-1 ring-slate-100">
                <Image src="/images/landing/indeci.webp" alt="INDECI" width={250} height={77} className="h-7 w-auto max-w-[44%] object-contain sm:h-11" />
                <span className="h-8 w-px bg-slate-200" aria-hidden="true" />
                <Image src="/images/landing/minsa.webp" alt="MINSA" width={500} height={134} className="h-7 w-auto max-w-[44%] object-contain sm:h-11" />
              </div>
            </Reveal>
            <div>
              <Reveal>
                <Eyebrow>{copy.accreditationsLabel}</Eyebrow>
                <h2 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-[2.6rem]">{copy.whyTitle}</h2>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{copy.whyText}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <CheckList items={copy.whyPoints} className="mt-8" />
              </Reveal>
              <Reveal delay={0.2}>
                <Cta className="mt-9 w-full sm:w-auto">{copy.cta}</Cta>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Testimonios */}
        <section className="relative isolate overflow-hidden bg-navy py-16 text-white sm:py-24">
          <div className="dot-grid absolute inset-0 -z-10 opacity-40 invert" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal className="flex flex-col items-center text-center">
              <div className="rounded-2xl bg-white px-5 py-2">
                <Image src="/images/landing/google.webp" alt="Google" width={400} height={167} className="h-10 w-auto" />
              </div>
              <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight sm:text-[2.6rem]">{copy.testimonialsTitle}</h2>
            </Reveal>
            <RevealGroup className="no-scrollbar -mx-4 mt-10 flex gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
              {copy.testimonials.map((item) => (
                <RevealItem
                  as="article"
                  key={item.name}
                  className="flex w-[85%] shrink-0 flex-col rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:w-[60%] sm:p-7 md:w-auto backdrop-blur transition-colors hover:bg-white/10"
                >
                  <Stars />
                  <h3 className="mt-5 text-lg font-bold text-teal">{item.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-white/80">{item.quote}</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                    <Image src={item.image} alt="" width={90} height={90} className="h-12 w-12 rounded-full ring-2 ring-teal/60" />
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-sm text-white/60">{copy.testimonialRole}</p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        {/* Ubicación */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow>{copy.locationLabel}</Eyebrow>
                <h2 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-[2.4rem]">{landing.contactTitle}</h2>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{copy.locationText}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <CheckList items={locationPointsFor(landing)} className="mt-8" />
              </Reveal>
              <Reveal delay={0.2}>
                <Cta className="mt-9 w-full sm:w-auto">{copy.cta}</Cta>
              </Reveal>
            </div>
            <Reveal from="right" className="relative">
              <div className="absolute -bottom-2 -left-2 h-full w-full rounded-[2rem] bg-rose/20 sm:-bottom-6 sm:-left-6" aria-hidden="true" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl lg:aspect-[5/4]">
                <Image src="/images/landing/contacto.jpg" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[30%_center]" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Convenios */}
        <section aria-labelledby="convenios" className="border-y border-slate-100 bg-ice/60 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 id="convenios" className="text-center font-display text-2xl text-navy sm:text-3xl">
              {copy.partnersTitle}
            </h2>
            <Reveal className="marquee-mask mt-8 overflow-hidden">
              <ul className="marquee flex w-max items-center hover:[animation-play-state:paused]">
                {loop.map((partner, i) => (
                  <li
                    key={`${partner.src}-${i}`}
                    aria-hidden={i >= partners.length}
                    className="relative mx-4 h-24 w-48 shrink-0 rounded-2xl bg-white sm:mx-6"
                  >
                    <Image
                      src={partner.src}
                      alt={i >= partners.length ? "" : partner.name}
                      fill
                      sizes="192px"
                      className="object-contain p-4"
                    />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal className="text-center">
              <h2 className="font-display text-3xl leading-tight text-navy sm:text-[2.6rem]">{copy.faqTitle}</h2>
              <span className="mx-auto mt-5 block h-1 w-16 rounded-full bg-teal" aria-hidden="true" />
            </Reveal>
            <div className="mt-10">
              <LandingFaq items={faqsFor(landing)} />
            </div>
          </div>
        </section>

        {/* CTA final */}
        <section className="px-4 pb-16 sm:px-6 sm:pb-24">
          <Reveal from="scale" className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand px-6 py-14 text-center text-white sm:px-12 sm:py-20">
            <div className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-teal/30 blur-3xl" aria-hidden="true" />
            <div className="absolute -bottom-24 -left-24 -z-10 h-72 w-72 rounded-full bg-rose/25 blur-3xl" aria-hidden="true" />
            <h2 className="mx-auto max-w-3xl font-display text-3xl leading-tight sm:text-5xl">{copy.finalTitle}</h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">{copy.finalText}</p>
            <Cta variant="light" className="mt-9 w-full sm:w-auto">
              {copy.cta}
            </Cta>
          </Reveal>
        </section>
      </main>

      <footer className="bg-navy">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
          <Logo light />
          <p className="text-sm text-white/60">{copy.copyright}</p>
        </div>
      </footer>

      {/* WhatsApp flotante */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={copy.cta}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-30" aria-hidden="true" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </>
  );
}
