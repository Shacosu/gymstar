"use client";

import Image from "next/image";
import { Dumbbell, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "motion/react";

const SECTIONS = [
  { id: "inicio", label: "Inicio" },
  { id: "dinamica", label: "Dinámica" },
  { id: "planes", label: "Planes" },
  { id: "horarios", label: "Horarios" },
  { id: "instalaciones", label: "Instalaciones" },
  { id: "preguntas-frecuentes", label: "FAQ" },
  { id: "contacto", label: "Contacto" },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const navOffset = 80;
  const rect = el.getBoundingClientRect();
  const offsetTop = window.scrollY + rect.top - navOffset;

  window.scrollTo({ top: offsetTop, behavior: "smooth" });
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handler();
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`fixed inset-x-0 top-0 z-40 border-b border-violet-500/25 bg-zinc-950/80 backdrop-blur-lg ${isScrolled ? "shadow-[0_10px_35px_rgba(0,0,0,0.75)]" : "shadow-[0_0_18px_rgba(15,23,42,0.85)]"
        }`}
    >
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-sm sm:px-6">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-25 mix-blend-screen">
          <div className="absolute -left-6 top-1/2 h-9 w-28 -translate-y-1/2 -skew-x-12 bg-gradient-to-r from-violet-500/35 via-fuchsia-500/30 to-transparent" />
          <div className="absolute right-0 top-0 h-px w-32 bg-gradient-to-r from-transparent via-violet-400/60 to-transparent" />
        </div>
        <button
          type="button"
          onClick={() => scrollToSection("inicio")}
          className="flex items-center gap-2 text-left text-xs font-semibold uppercase tracking-[0.2em] text-zinc-100"
        >
          <span className="relative inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-violet-300/60 bg-zinc-950 shadow-[0_0_18px_rgba(79,70,229,0.7)]">
            <Image
              src="/assets/logo.jpg"
              alt="GymStar logo"
              title="Logo GymStar Ciudad Satelite, Maipu"
              fill
              sizes="32px"
              className="object-cover"
            />
          </span>
          <span className="leading-tight">
            GymStar
            <span className="block text-[0.65rem] font-normal text-zinc-400">
              Fuerza &amp; hipertrofia
            </span>
          </span>
        </button>
        <div className="hidden items-center gap-1 md:flex">
          {SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-zinc-300 transition hover:bg-violet-600/20 hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToSection("contacto")}
            className="hidden rounded-full bg-violet-500 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-50 shadow-[0_0_25px_rgba(139,92,246,0.75)] transition hover:bg-violet-400 hover:shadow-[0_0_40px_rgba(196,181,253,0.9)] sm:block"
          >
            Reservar
          </button>
          <button
            type="button"
            aria-label="Abrir menú"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-400/50 bg-black/60 text-zinc-100 shadow-[0_0_18px_rgba(79,70,229,0.7)] transition hover:bg-violet-600/20 md:hidden"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>
      {isMenuOpen && (
        <div className="border-t border-violet-500/20 bg-zinc-950/95 shadow-[0_18px_35px_rgba(0,0,0,0.85)] md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 text-xs font-medium uppercase tracking-[0.2em] text-zinc-200">
            {SECTIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  scrollToSection(item.id);
                  setIsMenuOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-full px-3 py-2 text-left hover:bg-violet-600/15"
              >
                <span>{item.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                scrollToSection("contacto");
                setIsMenuOpen(false);
              }}
              className="mt-1 inline-flex items-center justify-center rounded-full bg-violet-500 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-50 shadow-[0_0_25px_rgba(139,92,246,0.75)] hover:bg-violet-400"
            >
              Reservar
            </button>
          </div>
        </div>
      )}
    </motion.header>
  );
}
