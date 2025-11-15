"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const faqs = [
  {
    question: "\u00bfD\u00f3nde est\u00e1 ubicado GymStar?",
    answer:
      "Estamos en Ciudad Satelite, Maipu, en el sector poniente de Santiago. Es una ubicacion pensada para vecinos de Ciudad Satelite y comunas cercanas de Maipu.",
  },
  {
    question: "\u00bfEl enfoque es fuerza, hipertrofia o acondicionamiento general?",
    answer:
      "Nuestro foco principal es el entrenamiento de fuerza e hipertrofia, con progresiones planificadas para aumentar masa muscular y fuerza de manera segura.",
  },
  {
    question: "\u00bfNecesito experiencia previa para entrenar?",
    answer:
      "No. Trabajamos con alumnos principiantes y avanzados. Adaptamos cargas, volumen y dificultad a tu nivel actual.",
  },
  {
    question: "\u00bfC\u00f3mo funcionan los horarios y las reservas?",
    answer:
      "Trabajamos con cupos por bloque horario. Reservas tu horario, llegas a entrenar y tienes tu lugar y equipo asegurados, sin perder tiempo esperando maquinas.",
  },
  {
    question: "\u00bfOfrecen primera sesi\u00f3n gratuita?",
    answer:
      "Si. Puedes agendar una primera sesion gratuita para conocer el gimnasio en Ciudad Satelite, Maipu, probar la dinamica y resolver todas tus dudas.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="preguntas-frecuentes"
      className="border-t border-zinc-800 bg-zinc-950 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            Preguntas frecuentes
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            Resolvemos las dudas mas comunes sobre entrenar fuerza e hipertrofia en
            Ciudad Satelite, Maipu. Si tienes otra pregunta, puedes escribirnos al final
            de la pagina.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={item.question}
                initial={{ opacity: 0, y: 4 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                className="group cursor-pointer rounded-2xl border border-violet-500/30 bg-zinc-950/90 px-4 py-5 text-sm text-zinc-300 shadow-[0_0_26px_rgba(24,24,27,0.9)]"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                role="button"
                aria-expanded={isOpen}
              >
                <div className="flex w-full items-center justify-between gap-4 text-left">
                  <span className="text-sm font-semibold text-zinc-100">
                    {item.question}
                  </span>
                  <span className={`flex items-center gap-2 shrink-0 rounded-full border border-violet-400/60 bg-zinc-950 px-2 py-[3px] text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-violet-200 transition-colors ${isOpen ? "bg-violet-500/20 border-violet-300 text-violet-100" : ""}`}>
                    <span>{isOpen ? "Ocultar" : "Ver"}</span>
                    <span
                      className={`text-[0.7rem] transition-transform duration-200 ${isOpen ? "rotate-180" : "rotate-0"}`}
                    >
                      ▾
                    </span>
                  </span>
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={item.answer}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.14, ease: "easeOut" }}
                      className="mt-3 text-sm leading-relaxed text-zinc-300"
                    >
                      <p>
                        {item.answer}
                        {item.question === "¿Ofrecen primera sesión gratuita?" && (
                          <>
                            {" "}
                            Si prefieres coordinar directo por redes, {""}
                            <a
                              href="https://instagram.com/GymStarCL"
                              target="_blank"
                              rel="noreferrer"
                              className="font-semibold text-violet-200 underline-offset-4 hover:underline"
                            >
                              click aqui para agendar por Instagram
                            </a>
                            .
                          </>
                        )}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
