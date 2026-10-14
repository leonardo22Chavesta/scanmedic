"use client";

import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/button";
import { useBooking } from "@/components/booking-provider";
import { Logo } from "@/components/logo";
import { contact, navLinks } from "@/lib/content";

export function Navbar() {
  const { openBooking } = useBooking();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#inicio" aria-label="Scan Medic, inicio">
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Secciones">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="whitespace-nowrap text-sm font-semibold text-muted transition-colors hover:text-navy">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${contact.phones[1].replace(/\s/g, "")}`}
            className="hidden items-center gap-2 px-3 text-sm font-semibold text-navy xl:inline-flex"
          >
            <Phone className="h-4 w-4 text-teal-deep" aria-hidden="true" />
            {contact.phones[1]}
          </a>
          <Button className="whitespace-nowrap px-4 sm:px-6" onClick={() => openBooking()}>
            Reservar cita
          </Button>
          <button
            type="button"
            className="rounded-full border border-slate-200 p-2.5 text-navy lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-slate-100 bg-white px-4 py-3 lg:hidden" aria-label="Secciones móvil">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="border-b border-slate-100 py-3 text-sm font-semibold text-navy last:border-b-0"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button
              className="mt-3 sm:hidden"
              onClick={() => {
                setOpen(false);
                openBooking();
              }}
            >
              Reservar cita
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
