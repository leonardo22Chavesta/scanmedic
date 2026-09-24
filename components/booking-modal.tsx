"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/button";
import { useBooking } from "@/components/booking-provider";
import { contact, studyOptions } from "@/lib/content";

type FormState = {
  name: string;
  phone: string;
  email: string;
  study: string;
  schedule: string;
  notes: string;
};

const emptyForm: FormState = {
  name: "",
  phone: "",
  email: "",
  study: "",
  schedule: "Sin preferencia",
  notes: "",
};

export function BookingModal() {
  const { state, closeBooking } = useBooking();
  const titleId = useId();
  const firstField = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!state.open) return;
    setSaved(false);
    setErrors({});
    setForm({
      ...emptyForm,
      study: state.study || studyOptions[0],
    });
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => firstField.current?.focus(), 40);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBooking();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [state.open, state.study, closeBooking]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 3) nextErrors.name = "Ingresa tu nombre completo.";
    if (form.phone.trim().length < 8) nextErrors.phone = "Ingresa un teléfono de contacto.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Ingresa un correo válido.";
    if (!form.study) nextErrors.study = "Selecciona un estudio.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const payload = {
      ...form,
      urgent: state.urgent,
      createdAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem("scanmedic-solicitud", JSON.stringify(payload));
    } catch {
      // El resumen en pantalla sigue disponible si el navegador bloquea el almacenamiento.
    }
    setSaved(true);
  }

  return (
    <AnimatePresence>
      {state.open ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/45 p-4 backdrop-blur-sm sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={closeBooking}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[1.75rem] bg-white shadow-2xl"
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 12, opacity: 0 }}
            transition={{ duration: 0.22 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-deep">
                  {state.urgent ? "Línea de urgencias" : "Reserva"}
                </p>
                <h2 id={titleId} className="mt-1 font-display text-2xl text-navy">
                  {state.urgent ? "Estudio prioritario" : "Reserva tu cita"}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                className="rounded-full border border-slate-200 p-2 text-navy hover:border-teal-deep"
                aria-label="Cerrar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {saved ? (
              <div className="space-y-4 px-5 py-5">
                <div className="border border-emerald-200 bg-emerald-50 px-4 py-3 rounded-md">
                  <p className="text-sm font-medium text-mint">Solicitud registrada en este navegador</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    La cita queda sujeta a confirmación de horario, orden médica y preparación. Esta versión guarda los datos en tu navegador y todavía no los envía a una sede.
                  </p>
                </div>
                <dl className="grid gap-3 border border-slate-200 p-4 text-sm rounded-md">
                  <div>
                    <dt className="text-slate-500">Paciente</dt>
                    <dd className="font-medium text-navy">{form.name}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Estudio</dt>
                    <dd className="font-medium text-navy">{form.study}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Contacto</dt>
                    <dd className="font-medium text-navy">
                      {form.phone} · {form.email}
                    </dd>
                  </div>
                </dl>
                <Button onClick={closeBooking}>Cerrar</Button>
              </div>
            ) : (
              <form className="space-y-4 px-5 py-5" onSubmit={onSubmit}>
                {state.urgent ? (
                  <p className="border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-mint rounded-sm">
                    Canal de estudios prioritarios. Coordinación valida la indicación antes de asignar hora.
                  </p>
                ) : null}
                <Field label="Nombre completo" error={errors.name}>
                  <input
                    ref={firstField}
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    className={inputClass}
                    autoComplete="name"
                  />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Teléfono" error={errors.phone}>
                    <input
                      value={form.phone}
                      onChange={(event) => update("phone", event.target.value)}
                      className={inputClass}
                      autoComplete="tel"
                      inputMode="tel"
                    />
                  </Field>
                  <Field label="Correo" error={errors.email}>
                    <input
                      value={form.email}
                      onChange={(event) => update("email", event.target.value)}
                      className={inputClass}
                      autoComplete="email"
                      inputMode="email"
                    />
                  </Field>
                </div>
                <Field label="Estudio" error={errors.study}>
                  <select value={form.study} onChange={(event) => update("study", event.target.value)} className={inputClass}>
                    {studyOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Sede">
                    <p className={`${inputClass} bg-ice text-muted`}>{contact.address}</p>
                  </Field>
                  <Field label="Horario de preferencia">
                    <select
                      value={form.schedule}
                      onChange={(event) => update("schedule", event.target.value)}
                      className={inputClass}
                    >
                      <option>Sin preferencia</option>
                      <option>Mañana</option>
                      <option>Tarde</option>
                    </select>
                  </Field>
                </div>
                <Field label="Notas para coordinación">
                  <textarea
                    value={form.notes}
                    onChange={(event) => update("notes", event.target.value)}
                    className={`${inputClass} min-h-24 resize-y`}
                    placeholder="Orden médica, claustrofobia, aseguradora u otra indicación relevante."
                  />
                </Field>
                <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                  <Button variant="secondary" onClick={closeBooking}>
                    Cancelar
                  </Button>
                  <Button type="submit">Confirmar solicitud de cita</Button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-navy outline-none focus:border-teal-deep";

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm text-navy">
      <span className="mb-1.5 block font-medium">{label}</span>
      {children}
      {error ? <span className="mt-1 block text-xs text-red-700">{error}</span> : null}
    </label>
  );
}
