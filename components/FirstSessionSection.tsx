import { motion } from "motion/react";

export function FirstSessionSection() {
  const handleClick = () => {
    const el = document.getElementById("contacto");
    if (!el) return;
    const navOffset = 80;
    const rect = el.getBoundingClientRect();
    const offsetTop = window.scrollY + rect.top - navOffset;
    window.scrollTo({ top: offsetTop, behavior: "smooth" });
  };

  return (
    <section
      id="primera-sesion"
      className="border-t border-zinc-800 bg-gradient-to-r from-violet-900/60 via-zinc-950 to-fuchsia-900/40 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            Primera sesion gratuita
          </h2>
          <p className="text-sm leading-relaxed text-violet-50">
            Si quieres conocer GymStar en Ciudad Satelite, Maipu antes de inscribirte, puedes agendar una primera sesion gratuita. Veras el lugar, entenderas el sistema y podras hacer todas las preguntas que tengas.
          </p>
        </div>
        <motion.button
          type="button"
          whileHover={{ y: -2, boxShadow: "0 0 40px rgba(196,181,253,0.9)" }}
          whileTap={{ scale: 0.97 }}
          onClick={handleClick}
          className="mt-2 inline-flex items-center justify-center rounded-full bg-zinc-950/90 px-7 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-violet-100 shadow-[0_0_35px_rgba(24,24,27,0.9)] ring-1 ring-violet-300/70 transition hover:bg-violet-500 hover:text-zinc-950"
        >
          Quiero mi sesion gratuita
        </motion.button>
      </div>
    </section>
  );
}
