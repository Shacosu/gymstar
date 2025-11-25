import Image from "next/image";
import { Flame, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const plans = [
  {
    name: "Plan Giorno Giovanna",
    detail: "2 clases a la semana",
    price: "$40.000 mensuales",
    accent: "from-violet-500/90 to-fuchsia-500/90",
  },
  {
    name: "Plan Jonathan Joestar",
    detail: "3 clases a la semana",
    price: "$60.000 mensuales",
    accent: "from-violet-400/90 to-emerald-400/90",
  },
];

export function PlansSection() {
  return (
    <section
      id="planes"
      className="relative border-t border-zinc-800 bg-zinc-950 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.45]">
        <Image
          src="/assets/planes.jpg"
          alt="Planes de entrenamiento GymStar"
          title="Planes de entrenamiento en GymStar Ciudad Satelite, Maipu"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/80 to-zinc-950/95" />
      </div>
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10">
        <div className="max-w-3xl space-y-4">
          <h2 className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            <Flame className="h-5 w-5 text-violet-300" />
            Planes y precios
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            La mensualidad se paga por adelantado. Todos los planes incluyen acceso al sistema de reservas y acompanamiento del entrenador en cada sesion.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-zinc-950/95 p-[1px] shadow-[0_0_34px_rgba(15,23,42,0.9)]"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${plan.accent} opacity-40 mix-blend-screen`}
              />
              <div className="relative flex h-full flex-col justify-between rounded-3xl bg-zinc-950/95 px-6 py-6">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-50">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-zinc-200">{plan.detail}</p>
                </div>
                <div className="mt-4 flex items-end justify-between gap-4">
                  <p className="text-lg font-bold text-violet-100">{plan.price}</p>
                  <div className="flex items-center gap-2 text-right text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-zinc-300 ">
                    <Sparkles className="h-6 w-6 text-violet-200" />
                    <div className="rounded-full border border-violet-400/70 bg-zinc-950/90 px-3 py-1">
                      Cupos limitados
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-2 rounded-2xl border border-violet-500/35 bg-gradient-to-r from-violet-600/20 via-fuchsia-500/16 to-violet-500/20 px-6 py-5 text-sm text-violet-50 shadow-[0_0_26px_rgba(88,28,135,0.75)]">
          <p>
            Primera sesion gratuita para conocer el lugar, el sistema y resolver todas tus dudas.
          </p>
        </div>
      </div>
    </section>
  );
}
