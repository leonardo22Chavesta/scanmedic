"use client";

import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/button";
import { useBooking } from "@/components/booking-provider";
import { Logo } from "@/components/logo";
import { contact, navLinks } from "@/lib/content";
import { WHATSAPP_MESSAGE } from "@/lib/landings";

export function Footer() {
  const { openBooking } = useBooking();

  return (
    <footer id="contacto" className="scroll-mt-20 bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] bg-brand p-8 sm:p-12 md:flex-row md:items-center">
          <div>
            <p className="font-display text-3xl leading-tight sm:text-4xl">¿Listo para tu estudio?</p>
            <p className="mt-3 max-w-md text-white/75">Reserva tu cita y te enviamos todas las indicaciones previas.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="light" onClick={() => openBooking()}>
              Reservar cita
            </Button>
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10"
            >
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
            Centro de Resonancia Magnética con más de 15 años de experiencia en Lima.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Secciones</h2>
          <ul className="mt-5 space-y-2.5 text-sm text-white/70">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Visítanos</h2>
          <ul className="mt-5 space-y-4 text-sm text-white/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              <a href={contact.mapUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                {contact.address}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              {contact.hours}
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-teal">Contacto</h2>
          <ul className="mt-5 space-y-4 text-sm text-white/70">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              <span className="flex flex-col gap-1">
                {contact.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone.replace(/[\s()]/g, "")}`} className="hover:text-white">
                    {phone}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              <span className="flex flex-col gap-1">
                {contact.emails.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="break-all hover:text-white">
                    {email}
                  </a>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs text-white/50 sm:px-6">
          © {new Date().getFullYear()} Scan Medic. La información de esta página es orientativa y no sustituye la indicación de tu médico tratante.
        </p>
      </div>
    </footer>
  );
}
