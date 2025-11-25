"use client";

import Image from "next/image";
import { Clock } from "lucide-react";
import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex lg:min-h-screen min-h-[80vh] items-center justify-center overflow-hidden bg-zinc-950 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 opacity-75">
        <Image
          src="/assets/background.jpg"
          alt="Fondo principal de GymStar CL"
          title="Fondo principal de GymStar en Ciudad Satelite, Maipu"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-zinc-950/96" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.45),_transparent_55%),_radial-gradient(circle_at_bottom,_rgba(236,72,153,0.45),_transparent_55%)] mix-blend-soft-light" />
        <div className="absolute -left-24 top-10 h-36 w-52 -skew-x-12 border border-violet-400/35" />
        <div className="absolute bottom-6 right-4 flex flex-col items-end gap-1 text-[2.2rem] font-black tracking-[0.32em] text-violet-200/55">
          <span>ド</span>
          <span>ド</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-10 text-center md:flex-row md:items-center md:justify-between md:text-left">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-2xl space-y-6"
        >
          <div className="space-y-6">
            <p className="hidden items-center gap-2 rounded-full border border-violet-400/70 bg-black/70 px-4 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-violet-100 shadow-[0_0_30px_rgba(139,92,246,0.95)] sm:inline-flex">
              <span className="text-[0.7rem]">★</span>
              Fuerza &amp; hipertrofia en Ciudad Satélite
            </p>

            <h1 className="max-w-4xl lg:text-start text-center text-4xl font-extrabold leading-[1.09] tracking-tight text-zinc-50 drop-shadow-[0_0_18px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-6xl">
              <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-violet-200 bg-clip-text text-transparent">
                GymStar
              </span>{" "}
              <span className="text-zinc-100 block"> Conviertete en un <span className="text-violet-200">Jojo</span> con entrenamiento de fuerza e hipertrofia</span>
            </h1>

            <p className="max-w-2xl text-pretty text-[0.85rem] leading-relaxed text-zinc-300 sm:text-base opacity-75">
              GymStar es un gimnasio de barrio en Maipu con entrenamientos planificados, guiados y supervisados para que ganes fuerza y masa muscular sin perder tiempo.
            </p>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <motion.button
                type="button"
                whileHover={{ y: -2, boxShadow: "0 0 35px rgba(196,181,253,0.9)" }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  const el = document.getElementById("contacto");
                  if (!el) return;
                  const navOffset = 80;
                  const rect = el.getBoundingClientRect();
                  const offsetTop = window.scrollY + rect.top - navOffset;
                  window.scrollTo({ top: offsetTop, behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center rounded-full bg-violet-500 px-6 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-50 shadow-[0_0_35px_rgba(139,92,246,0.9)] transition hover:bg-violet-400 sm:px-7 sm:py-3 sm:text-xs sm:tracking-[0.25em]"
              >
                Reservar primera sesion gratuita
              </motion.button>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("planes");
                  if (!el) return;
                  const navOffset = 80;
                  const rect = el.getBoundingClientRect();
                  const offsetTop = window.scrollY + rect.top - navOffset;
                  window.scrollTo({ top: offsetTop, behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center rounded-full border border-violet-400/60 bg-zinc-950/80 px-6 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-violet-100 transition hover:bg-violet-500/20 sm:px-7 sm:py-3 sm:text-xs sm:tracking-[0.25em]"
              >
                Ver planes y precios
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[0.75rem] text-zinc-200 sm:justify-start">
              <div className="flex items-center gap-1.5 text-xs sm:text-[0.75rem]">
                <span className="text-sm font-extrabold tracking-tight text-violet-100 sm:text-base">40+</span>
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Miembros activos
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs sm:text-[0.75rem]">
                <span className="text-sm font-extrabold tracking-tight text-violet-100 sm:text-base">16</span>
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Sesiones por semana
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs sm:text-[0.75rem]">
                <span className="text-sm font-extrabold tracking-tight text-violet-100 sm:text-base">3+</span>
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  Años entrenando alumnos
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 hidden w-full max-w-sm md:mt-0 md:block"
        >
          <div className="relative overflow-hidden rounded-3xl border border-violet-400/40 bg-black/75 p-5 shadow-[0_0_40px_rgba(139,92,246,0.55)] backdrop-blur transition-transform transition-shadow duration-300 hover:-translate-y-1 hover:border-violet-300/60 hover:shadow-[0_0_55px_rgba(139,92,246,0.75)]">
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -left-16 bottom-0 h-32 w-32 rounded-full bg-pink-500/10 blur-3xl" />
            <div className="pointer-events-none absolute right-4 top-4 h-8 w-8 -rotate-6 rounded-xl border border-violet-400/60 bg-violet-500/10" />

            <div className="relative space-y-3 text-left text-sm text-zinc-100">
              <div className="inline-flex items-center gap-2 rounded-full bg-zinc-900/60 px-3 py-1.5">
                <Clock className="h-3.5 w-3.5 text-violet-300" />
                <p className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-violet-200 bg-[length:200%_200%] bg-clip-text text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-transparent motion-safe:animate-[pulse_2.6s_ease-in-out_infinite]">
                  Horarios principales
                </p>
              </div>
              <p className="text-xs text-zinc-200">
                Lunes a viernes: <span className="font-semibold text-zinc-50">9:00 y 11:00 · 18:00 y 20:00</span>
              </p>
              <p className="text-xs text-zinc-200">
                Sabado, domingo y festivos: <span className="font-semibold text-zinc-50">9:00 y 11:00</span>
              </p>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById("horarios");
                  if (!el) return;
                  const navOffset = 80;
                  const rect = el.getBoundingClientRect();
                  const offsetTop = window.scrollY + rect.top - navOffset;
                  window.scrollTo({ top: offsetTop, behavior: "smooth" });
                }}
                className="mt-3 inline-flex items-center justify-center rounded-full border border-violet-400/70 bg-zinc-950/80 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-violet-100 transition hover:bg-violet-500/20"
              >
                Ver detalles de horarios
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
