"use client";

import Image from "next/image";
import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-zinc-950 px-4 pb-16 pt-24 sm:px-6 lg:px-8"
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
          <span>ド</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-6 text-center md:items-center md:text-left">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-3xl space-y-6"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-violet-400/70 bg-black/70 px-4 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-violet-100 shadow-[0_0_30px_rgba(139,92,246,0.95)]">
            <span className="text-[0.7rem]">★</span>
            Fuerza &amp; hipertrofia en Ciudad Satélite
          </p>

          <h1 className="max-w-3xl text-balance text-3xl font-extrabold leading-[1.08] tracking-tight text-zinc-50 drop-shadow-[0_0_18px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-6xl">
            Entrenamiento de fuerza e hipertrofia en Ciudad Satelite
          </h1>

          <p className="max-w-xl text-balance text-[0.8rem] leading-relaxed text-zinc-200 sm:text-base">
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

          <div className="mt-5 grid w-full max-w-3xl gap-3 text-left text-[0.75rem] text-zinc-200 sm:grid-cols-3 sm:gap-4">
            <div className="rounded-xl border border-violet-500/35 bg-zinc-950/80 px-3.5 py-3.5 shadow-[0_0_22px_rgba(24,24,27,0.95)] sm:rounded-2xl sm:px-4 sm:py-4">
              <p className="text-xl font-extrabold tracking-tight text-violet-100 sm:text-2xl">40+</p>
              <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Miembros activos
              </p>
            </div>
            <div className="rounded-xl border border-violet-500/35 bg-zinc-950/80 px-3.5 py-3.5 shadow-[0_0_22px_rgba(24,24,27,0.95)] sm:rounded-2xl sm:px-4 sm:py-4">
              <p className="text-xl font-extrabold tracking-tight text-violet-100 sm:text-2xl">16</p>
              <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Sesiones por semana
              </p>
            </div>
            <div className="rounded-xl border border-violet-500/35 bg-zinc-950/80 px-3.5 py-3.5 shadow-[0_0_22px_rgba(24,24,27,0.95)] sm:rounded-2xl sm:px-4 sm:py-4">
              <p className="text-xl font-extrabold tracking-tight text-violet-100 sm:text-2xl">3+</p>
              <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Años entrenando alumnos
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
