import { motion } from "motion/react";

const cards = [
  {
    title: "Entrenamientos planificados",
    body: "Rutinas estructuradas segun tu nivel y objetivos, con progresiones claras de carga y volumen.",
  },
  {
    title: "Supervision constante",
    body: "Un entrenador corrige tu tecnica, te indica cargas y controla los descansos.",
  },
  {
    title: "Sesiones eficientes",
    body: "Entrenamientos pensados para aprovechar al maximo cada minuto. Olvidate de pasar 3 horas encerrado en el gimnasio.",
  },
];

export function TrainingSection() {
  return (
    <section
      id="dinamica"
      className="border-t border-zinc-800 bg-zinc-950 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            Dinamica del entrenamiento
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            En GymStar, en Ciudad Satelite, Maipu, vienes a entrenar fuerza e hipertrofia, con prioridad en el aumento de masa muscular y fuerza, bajo la supervision, guia y apoyo de un entrenador.
          </p>
          <p className="text-sm leading-relaxed text-zinc-300">
            Trabajamos bajo un sistema de horarios con reserva de horas. Esto asegura que puedas realizar tu entrenamiento de forma fluida y eficiente, sin perder tiempo esperando maquinas como en un gimnasio comercial.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="relative overflow-hidden rounded-2xl border border-violet-500/25 bg-gradient-to-b from-zinc-950 via-zinc-950 to-violet-950/30 p-[1px] shadow-[0_0_40px_rgba(24,24,27,0.9)]"
            >
              <div className="absolute inset-0 opacity-40 mix-blend-screen">
                <div className="absolute -right-8 top-6 h-24 w-24 rotate-12 border border-violet-500/50" />
              </div>
              <div className="relative h-full rounded-2xl bg-zinc-950/95 px-5 py-5">
                <h3 className="text-sm font-semibold uppercase tracking-[0.22em] text-violet-100">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">{card.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
