"use client";

import { useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { TrainingSection } from "../components/TrainingSection";
import { PlansSection } from "../components/PlansSection";
import { ScheduleSection } from "../components/ScheduleSection";
import { FacilitiesSection } from "../components/FacilitiesSection";
import { InstagramSection } from "../components/InstagramSection";
import { JojoInspirationSection } from "../components/JojoInspirationSection";
import { BenefitsSection } from "../components/BenefitsSection";
import { FirstSessionSection } from "../components/FirstSessionSection";
import { ContactSection } from "../components/ContactSection";
import { FaqSection } from "../components/FaqSection";
import { Footer } from "../components/Footer";

function scrollToContact() {
  const el = document.getElementById("contacto");
  if (!el) return;
  const navOffset = 80;
  const rect = el.getBoundingClientRect();
  const offsetTop = window.scrollY + rect.top - navOffset;
  window.scrollTo({ top: offsetTop, behavior: "smooth" });
}

export default function Home() {
  const [impact, setImpact] = useState<{
    x: number;
    y: number;
    word: string;
    id: number;
  } | null>(null);

  const [jojoTrail, setJojoTrail] = useState<
    { x: number; y: number; char: string; id: number }[]
  >([]);

  const [toasts, setToasts] = useState<
    { id: number; type: "success" | "error"; message: string }[]
  >([]);

  const pushToast = (type: "success" | "error", message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const handleGlobalClick = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const words = ["POW!", "BAM!", "ORA!", "ZAP!", "DORA!"];
    const word = words[Math.floor(Math.random() * words.length)];
    setImpact({ x, y, word, id: Date.now() + Math.random() });
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const chars = ["ゴ", "ド", "オ"];
    const char = chars[Math.floor(Math.random() * chars.length)];
    const id = Date.now() + Math.random();
    setJojoTrail((prev) => {
      const next = [...prev, { x, y, char, id }];
      if (next.length > 12) next.shift();
      return next;
    });
  };

  return (
    <div
      className="relative min-h-screen bg-zinc-950 font-sans text-zinc-50"
      onClick={handleGlobalClick}
      onMouseMove={handleMouseMove}
    >
      <Navbar />
      <main className="pt-16">
        <HeroSection />
        <AboutSection />
        <TrainingSection />
        <PlansSection />
        <ScheduleSection />
        <FacilitiesSection />
        <InstagramSection />
        <JojoInspirationSection />
        <BenefitsSection />
        <FirstSessionSection />
        <FaqSection />
        <ContactSection
          onSuccessToast={() =>
            pushToast(
              "success",
              "Tu mensaje se registro correctamente (demo). Te responderemos pronto."
            )
          }
        />
      </main>
      <Footer />

      {impact && (
        <motion.div
          key={impact.id}
          initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
          animate={{ opacity: [0, 1, 0], scale: [0.6, 1, 1.2] }}
          transition={{ duration: 0.6 }}
          onAnimationComplete={() => setImpact(null)}
          className="pointer-events-none absolute z-50 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          style={{ left: impact.x, top: impact.y }}
        >
          <span className="rounded-full border border-amber-300/80 bg-amber-400/95 px-4 py-2 text-[1.4rem] font-black tracking-[0.16em] text-amber-950 shadow-[0_0_32px_rgba(251,191,36,0.9)]">
            {impact.word}
          </span>
        </motion.div>
      )}

      {jojoTrail.map((item) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: [0, 1, 0], y: -26 }}
          transition={{ duration: 0.9 }}
          className="pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-1/2 text-[1.15rem] font-black tracking-[0.3em] text-violet-300/80"
          style={{ left: item.x, top: item.y }}
        >
          {item.char}
        </motion.div>
      ))}

      {/* Toasts estilo JoJo */}
      <div className="pointer-events-none fixed top-4 right-4 z-50 flex max-w-xs flex-col items-end gap-3 sm:max-w-sm">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className={`pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] shadow-[0_0_26px_rgba(15,23,42,0.95)] ${toast.type === "success"
                ? "border-emerald-400/70 bg-emerald-500/15 text-emerald-200"
                : "border-rose-400/70 bg-rose-500/15 text-rose-200"
                }`}
            >
              <span className="mt-[1px] text-[0.9rem]">
                {toast.type === "success" ? "✦" : "✖"}
              </span>
              <span className="text-[0.7rem] leading-relaxed">{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={scrollToContact}
        className="fixed bottom-4 right-4 z-40 inline-flex items-center justify-center rounded-full bg-violet-500 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-50 shadow-[0_0_30px_rgba(139,92,246,0.9)] transition hover:bg-violet-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
      >
        Reservar
      </button>

      <a
        href="https://instagram.com/GymStarCL"
        target="_blank"
        rel="noreferrer"
        title="Contactar a GymStar por Instagram"
        className="fixed bottom-14 right-4 z-40 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-50 shadow-[0_0_26px_rgba(79,70,229,0.8)] transition hover:brightness-110"
      >
        <img src="/assets/instagram.png" alt="Instagram" title="Logo de Instagram" className="w-4 h-4 filter invert" />
        Contactanos
      </a>
    </div>
  );
}
