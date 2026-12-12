import Image from "next/image";
import { preconnect, preload } from "react-dom";
import { ArrowRight, Check, MapPin, Phone, Star, Zap } from "lucide-react";
import { EcgLine } from "@/components/ecg-line";
import { Logo } from "@/components/logo";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { CountUp } from "@/components/landing/count-up";
import { HeroVideo } from "@/components/landing/hero-video";
import { LandingFaq } from "@/components/landing/landing-faq";
import { cn } from "@/lib/cn";
import { partners } from "@/lib/content";
import { PHONE_URL, WHATSAPP_URL, faqsFor, landingCopy as copy, locationPointsFor, type Landing } from "@/lib/landings";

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
        "btn-agendar-cita group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-4 text-sm font-bold shadow-lg transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-deep sm:text-base",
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

/** Pinta en negrita los fragmentos del texto marcados con **asteriscos**. */
function Rich({ text, boldClassName }: { text: string; boldClassName?: string }) {
  return text.split(/\*\*(.+?)\*\*/).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className={cn("font-bold", boldClassName)}>
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function CheckList({ items, tone = "light", className }: { items: string[]; tone?: "light" | "dark"; className?: string }) {
  return (
    <ul className={cn("space-y-2", className)}>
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
          <span className={cn("leading-relaxed", tone === "dark" ? "text-white/90" : "text-ink")}>
            <Rich text={item} boldClassName={tone === "dark" ? "text-white" : "text-navy"} />
          </span>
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

// En móvil la portada aparece quieta: anula la animación de entrada de Reveal.
const HERO_STATIC_MOBILE = "max-md:opacity-100! max-md:transform-none!";

export function LandingPage({ landing }: { landing: Landing }) {
  // Adelanta la conexión a Cloudinary y la imagen de portada para que el video aparezca antes.
  preconnect("https://res.cloudinary.com");
  preload(landing.video.poster, { as: "image", fetchPriority: "high" });
  const loop = [...partners, ...partners];

  return (
    <>
      {/* Franja de promo fija arriba (solo en las landings con oferta) */}
      {landing.showPromoBar ? (
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="btn-agendar-cita group sticky top-0 z-50 flex items-center justify-center gap-2.5 border-b border-white/10 bg-brand px-4 py-2.5 text-sm text-white shadow-[0_6px_20px_-12px_rgba(0,0,0,0.5)] transition-colors hover:bg-navy sm:gap-3 sm:text-[15px]"
        >
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inset-0 animate-ping rounded-full bg-teal opacity-75 max-md:hidden" />
            <span className="relative h-2 w-2 rounded-full bg-teal" />
          </span>
          <span>
            {copy.promoText} <strong className="font-bold text-teal">{copy.promoPrice}</strong>
          </span>
          <span className="hidden items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-xs font-bold transition-colors group-hover:bg-teal group-hover:text-navy sm:inline-flex">
            {copy.headerCta}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </a>
      ) : null}

      <main id="contenido">
        {/* Portada con barra superior transparente */}
        <section className="relative isolate overflow-hidden bg-navy text-white">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-navy via-navy/90 to-brand/80" aria-hidden="true" />
          <div className="absolute -right-32 top-1/4 -z-10 h-96 w-96 rounded-full bg-teal/20 blur-3xl max-md:hidden" aria-hidden="true" />

          <header className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-7">
            <span className="[&_svg]:h-7 [&_svg]:w-7 [&>span]:gap-2 [&_span_span]:text-lg sm:[&_svg]:h-9 sm:[&_svg]:w-9 sm:[&_span_span]:text-xl">
              <Logo light />
            </span>
            <div className="hidden md:block">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-agendar-cita inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-3 py-2 text-[11px] min-[380px]:px-4 min-[380px]:py-2.5 min-[380px]:text-xs font-bold text-white backdrop-blur transition-colors hover:bg-teal hover:text-navy sm:px-6 sm:py-3 sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {copy.headerCta}
              </a>
            
            </div>
          </header>

          <div className="mx-auto grid max-w-7xl items-center px-4 pb-32 pt-4 sm:px-6 sm:pb-40 sm:pt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-44 lg:pt-20">
            <div>
              <Reveal className={HERO_STATIC_MOBILE}>
                <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 py-1 pl-2 pr-4 backdrop-blur">
                  <Stars />
                  <span className="text-xs font-semibold text-white/90 sm:text-sm">{copy.heroProof}</span>
                </div>
              </Reveal>
              <Reveal delay={0.08} className={HERO_STATIC_MOBILE}>
                <h1 className="mt-4 font-display text-[2rem] leading-[1.25] sm:text-5xl sm:leading-[1.1] lg:text-[3.3rem]">{landing.title}</h1>
              </Reveal>
              <Reveal delay={0.16} className={HERO_STATIC_MOBILE}>
                <p className="mt-4 mb-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                  <Rich text={copy.heroText} boldClassName="text-white" />
                </p>
              </Reveal>
              <Reveal delay={0.24} className={HERO_STATIC_MOBILE}>
                <CheckList items={copy.heroPoints} tone="dark" className="mt-2 sm:text-lg" />
              </Reveal>
              <Reveal delay={0.32} className={HERO_STATIC_MOBILE}>
                <Cta variant="teal" className="mt-3 mb-3 w-full sm:w-auto">
                  {copy.cta}
                </Cta>
                {/* <p className="mt-4 flex items-center justify-center gap-2 text-sm text-white/80 sm:justify-start sm:text-base">
                  <Zap className="h-4 w-4 shrink-0 fill-current text-teal" aria-hidden="true" />
                  <span>
                    <Rich text={copy.heroExpress} boldClassName="text-teal" />
                  </span>
                </p> */}
              </Reveal>
            </div>

            <Reveal from="right" delay={0.2} className={cn("relative", HERO_STATIC_MOBILE)}>
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-teal/50 via-white/10 to-rose/40 blur-sm sm:-inset-4" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[1.6rem] bg-navy shadow-2xl shadow-black/40 ring-1 ring-white/20">
                <div className="aspect-video">
                  <HeroVideo src={landing.video.url} poster={landing.video.poster} title={landing.title} />
                </div>
              </div>
            </Reveal>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-16 -z-10 text-teal sm:bottom-20" aria-hidden="true">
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
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 to-brand/70" aria-hidden="true" />
            <div className="flex min-h-[260px] flex-col items-center justify-center px-6 py-14 text-center sm:min-h-[320px]">
              <h2 className="max-w-3xl font-display text-3xl leading-tight text-white sm:text-5xl">{copy.worry}</h2>
              <span className="mt-6 h-1 w-20 rounded-full bg-teal" aria-hidden="true" />
            </div>
          </Reveal>
        </section>

        {/* Así hacemos la diferencia */}
        <section id="diferencia"  className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <h2  className="font-display text-3xl leading-tight text-navy sm:text-[2.6rem]">{copy.differenceTitle}</h2>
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
                    <span className="pt-1.5 leading-relaxed text-ink">
                      <Rich text={point} boldClassName="text-navy" />
                    </span>
                  </RevealItem>
                ))}
              </RevealGroup>
              {/* Informe Express */}
              <Reveal className="mt-3">
                <div className="relative isolate flex items-start gap-4 overflow-hidden rounded-2xl bg-navy p-4 text-white shadow-[0_24px_50px_-28px_rgba(46,56,88,0.7)] ring-1 ring-teal/40 sm:p-5">
                  <div className="absolute -right-10 -top-10 -z-10 h-32 w-32 rounded-full bg-teal/20 blur-2xl max-md:hidden" aria-hidden="true" />
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal text-navy">
                    <Zap className="h-4 w-4 fill-current" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal">{copy.express.question}</p>
                    <p className="mt-1.5 text-lg font-bold leading-snug sm:text-xl">{copy.express.title}</p>
                    <p className="mt-1 text-white/85">
                      <Rich text={copy.express.price} boldClassName="text-teal" />
                    </p>
                    <p className="mt-1 text-sm text-white/60">{copy.express.note}</p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="hidden lg:block">
                <Cta className="mt-9">{copy.cta}</Cta>
              </Reveal>
            </div>
            <div>
              <Reveal delay={0.1} className="relative aspect-[3/2] overflow-hidden rounded-[1.6rem] shadow-[0_24px_50px_-28px_rgba(46,56,88,0.5)] lg:aspect-[4/3]">
                <Image
                  src="/images/landing/resonancia-siemens.webp"
                  alt="Tecnólogo colocando la antena de rodilla a una paciente en el resonador Siemens"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </Reveal>
              <Reveal delay={0.1} className="lg:hidden">
                <Cta className="mt-9 w-full sm:w-auto">{copy.cta}</Cta>
              </Reveal>
            </div>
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
                  <div className="relative h-14 w-14 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-100 sm:h-16 sm:w-16">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="64px"
                      unoptimized={item.image.endsWith(".svg")}
                      className="object-cover mix-blend-multiply"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-lg text-navy sm:mt-5 sm:text-2xl">{item.title}</h3>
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
        <section id="acreditaciones" className="py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <Eyebrow>{copy.accreditationsLabel}</Eyebrow>
                <h2 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-[2.6rem]">{copy.whyTitle}</h2>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{copy.whyText}</p>
              </Reveal>
              <Reveal  delay={0.1} className="mt-8 rounded-[2rem] border border-slate-100 bg-ice/60 p-6 sm:p-8">
                <CheckList items={copy.whyPoints} />
              </Reveal>
              <Reveal delay={0.2} className="hidden lg:block">
                <Cta className="mt-9">{copy.cta}</Cta>
              </Reveal>
            </div>
            <div>
              <Reveal delay={0.15} className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] shadow-[0_24px_50px_-28px_rgba(46,56,88,0.5)]">
                <Image
                  src="/images/fotos/scan-medic-16.webp"
                  alt="Tecnóloga preparando a una paciente con la antena de tórax"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover object-[center_55%]"
                />
              </Reveal>
              <Reveal delay={0.2} className="mt-6 grid grid-cols-2 gap-3">
                {copy.accreditationLogos.map((logo) => (
                  <div key={logo.src} className="relative h-20 rounded-2xl border border-slate-100 bg-white sm:h-24">
                    <Image src={logo.src} alt={logo.name} fill sizes="(min-width: 1024px) 22vw, 50vw" className="object-contain p-3" />
                  </div>
                ))}
              </Reveal>
              <Reveal delay={0.2} className="lg:hidden">
                <Cta className="mt-9 w-full sm:w-auto">{copy.cta}</Cta>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Testimonios */}
        <section id="testimoniosgoogle" className="relative isolate overflow-hidden bg-navy py-16 text-white sm:py-24">
          <div className="dot-grid absolute inset-0 -z-10 opacity-40 invert" aria-hidden="true" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Reveal  className="flex flex-col items-center text-center">
              <h2  className="max-w-2xl font-display text-3xl leading-tight sm:text-[2.6rem]">{copy.testimonialsTitle}</h2>
            </Reveal>
            <RevealGroup className="mt-10 grid gap-4 sm:mt-12 md:grid-cols-3 md:gap-5">
              {copy.testimonials.map((item) => (
                <RevealItem
                  as="article"
                  key={item.name}
                  className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.06] p-6 sm:p-7 md:backdrop-blur transition-colors hover:bg-white/10"
                >
                  <Stars />
                  <h3 className="mt-5 text-lg font-bold text-teal">{item.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-white/80">{item.quote}</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                    <Image src={item.avatar} alt={`Cliente ${item.name}`}width={48} height={48} className="h-12 w-12 shrink-0 rounded-full object-cover" />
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
          <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <div>
              <Reveal>
                <h2 className="inline-flex items-center gap-2 rounded-full bg-slate-600 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-md shadow-slate-600/30">
                  <MapPin className="h-4 w-4 text-teal" aria-hidden="true" />
                  {copy.locationLabel}
                </h2>
                <h2 className="mt-4 font-display text-3xl leading-tight text-navy sm:text-[2.4rem]">{landing.contactTitle}</h2>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                  <Rich text={copy.locationText} boldClassName="text-navy" />
                </p>
              </Reveal>
              <Reveal delay={0.1} className="mt-8 rounded-[2rem] border border-slate-100 bg-ice/60 p-6 sm:p-8">
                <CheckList items={locationPointsFor(landing)} />
              </Reveal>
              <Reveal delay={0.2} className="hidden lg:block">
                <Cta className="mt-9">{copy.cta}</Cta>
              </Reveal>
            </div>
            <div>
              <Reveal delay={0.15} className="relative aspect-[2.3/1] overflow-hidden rounded-[1.6rem] shadow-[0_24px_50px_-28px_rgba(46,56,88,0.5)] lg:aspect-[4/3]">
                <Image
                  src="/images/landing/contacto.webp"
                  alt="Fachada de la sede de Scan Medic en Santiago de Surco"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-[30%_center]"
                />
              </Reveal>
              <Reveal delay={0.2} className="lg:hidden">
                <Cta className="mt-9 w-full sm:w-auto">{copy.cta}</Cta>
              </Reveal>
            </div>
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
                    className="relative mx-3 h-32 w-60 shrink-0 rounded-2xl bg-white sm:mx-5 sm:h-36 sm:w-72"
                  >
                    <Image
                      src={partner.src}
                      alt={partner.name}
                      fill
                      sizes="288px"
                      className="object-contain p-2"
                    />
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Preguntas frecuentes */}
        <section id="faqs" className="py-16 sm:py-24">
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

      {/* Llamada flotante */}
      <a
        href={PHONE_URL}
        aria-label="Llamar al 932 951 986"
        className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-black/20 ring-2 ring-white transition-transform hover:scale-110"
      >
        <Phone className="h-6 w-6 fill-current" aria-hidden="true" />
      </a>

      {/* WhatsApp flotante */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label={copy.cta}
        className="qlwapp__button fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-30" aria-hidden="true" />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </>
  );
}
