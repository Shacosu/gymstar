import { motion } from "motion/react";

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="relative border-t border-zinc-800 bg-zinc-950 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="flex-1 space-y-6"
        >
          <h2 className="text-balance text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            Sobre GymStar
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            GymStar es un gimnasio de fuerza e hipertrofia ubicado en Ciudad Satelite, Maipu. Nacio como un gimnasio de barrio para personas que quieren entrenar bien, sin maquinas vacias ni rutinas improvisadas.
          </p>
          <p className="text-sm leading-relaxed text-zinc-300">
            Trabajamos con grupos pequenos, atencion cercana y un enfoque tecnico en cada ejercicio. No eres un numero mas: cada sesion esta pensada para que avances semana a semana.
          </p>

          <div className="mt-4 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-200">
              Nuestra filosofia
            </h3>
            <ul className="space-y-2 text-sm text-zinc-300">
              <li>Entrenar con proposito, no solo por repetir series.</li>
              <li>Cuidar la tecnica antes que subir peso.</li>
              <li>Medir el progreso y celebrarlo.</li>
              <li>Construir fuerza y masa muscular de forma segura.</li>
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="flex-1 space-y-4 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-zinc-950 via-zinc-900 to-violet-950/40 p-6 shadow-[0_0_40px_rgba(24,24,27,0.9)]"
        >
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-200">
            Nuestra identidad
          </h3>
          <p className="text-sm leading-relaxed text-zinc-200">
            La estetica inspirada en JoJo no es solo un estilo visual. Es la forma de recordarte que cada alumno tiene un "stand interior": su mejor version. En GymStar entrenamos para sacarla a la luz.
          </p>
          <div className="mt-4 flex items-center justify-end gap-2 text-[1.9rem] font-black tracking-[0.4em] text-violet-500/60">
            <span>ゴゴ</span>
            <span>ゴゴ</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
