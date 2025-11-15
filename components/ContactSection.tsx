"use client";

import { MapPin, Instagram } from "lucide-react";
import { FormEvent, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setSuccess(false);

    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
    }, 800);
  };

  return (
    <section
      id="contacto"
      className="border-t border-zinc-800 bg-zinc-950 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-start">
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Contacto
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300 max-w-xl">
              Escribenos si quieres reservar tu primera sesion gratuita en Ciudad Satelite, Maipu o tienes
              cualquier duda sobre horarios, planes o la dinamica del entrenamiento.
            </p>
            <div className="space-y-1 text-sm text-zinc-300">
              <p className="flex items-start gap-2">
                <MapPin className="mt-[2px] h-4 w-4 text-violet-300" />
                <span>
                  <span className="font-semibold text-zinc-100">Direccion:</span> El Alcazar Pte. 1658, Ciudad Satelite, Maipu, Santiago, Chile.
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="h-4 w-4 text-violet-300" />
                <span>
                  <span className="font-semibold text-zinc-100">Instagram:</span>{" "}
                  <a
                    href="https://instagram.com/GymStarCL"
                    target="_blank"
                    rel="noreferrer"
                    className="text-violet-300 underline-offset-4 hover:underline"
                  >
                    @GymStarCL
                  </a>
                </span>
              </p>

            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-violet-500/30 bg-zinc-950/95 p-5 shadow-[0_0_38px_rgba(24,24,27,0.9)]"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1 text-sm">
                <label htmlFor="nombre" className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                  Nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900/80 px-3 py-2 text-sm text-zinc-50 outline-none ring-0 transition focus:border-violet-400 focus:ring-1 focus:ring-violet-400"
                  required
                />
              </div>
              <div className="space-y-1 text-sm">
                <label htmlFor="correo" className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                  Correo
                </label>
                <input
                  id="correo"
                  name="correo"
                  type="email"
                  className="w-full rounded-md border border-zinc-700 bg-zinc-900/80 px-3 py-2 text-sm text-zinc-50 outline-none ring-0 transition focus:border-violet-400 focus:ring-1 focus:ring-violet-400"
                  required
                />
              </div>
            </div>
            <div className="space-y-1 text-sm">
              <label htmlFor="mensaje" className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
                Mensaje / Consulta
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={4}
                className="w-full rounded-md border border-zinc-700 bg-zinc-900/80 px-3 py-2 text-sm text-zinc-50 outline-none ring-0 transition focus:border-violet-400 focus:ring-1 focus:ring-violet-400"
                required
              />
            </div>
            <div className="space-y-3 text-sm">
              <label className="flex items-center gap-2 text-xs text-zinc-300">
                <input
                  type="checkbox"
                  name="primera-sesion"
                  className="h-4 w-4 rounded border-zinc-600 bg-zinc-900 text-violet-500 focus-visible:outline-none"
                />
                <span>Quiero agendar primera sesion gratuita</span>
              </label>
              <div className="flex justify-end">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={!isSubmitting ? { y: -1 } : undefined}
                  whileTap={!isSubmitting ? { scale: 0.97 } : undefined}
                  className="inline-flex items-center justify-center rounded-full bg-violet-500 px-5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-50 shadow-[0_0_30px_rgba(139,92,246,0.8)] transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:shadow-none"
                >
                  {isSubmitting ? "Enviando..." : "Enviar consulta"}
                </motion.button>
              </div>
            </div>
            <AnimatePresence>
              {success && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  className="text-xs text-emerald-400"
                >
                  Mensaje enviado (demo). Pronto integraremos el envio real.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </div>

        <div className="space-y-4 md:flex md:flex-col md:h-full">
          <div className="flex h-full flex-col rounded-2xl border border-violet-500/25 bg-zinc-950/95 p-4 text-sm text-zinc-400">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Mapa
            </p>
            <div className="mt-3 flex-1 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
              <iframe
                title="Mapa GymStar"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d587.6960714673227!2d-70.78341315909776!3d-33.56607880719984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662dd8dfad5233d%3A0x72e19335d37d6128!2sGymStar!5e0!3m2!1ses-419!2scl!4v1763080847759!5m2!1ses-419!2scl"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
