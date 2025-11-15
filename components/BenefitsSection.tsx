const benefits = [
  "Atencion personalizada en grupos pequenos.",
  "Entrenamientos guiados y planificados.",
  "Enfoque real en fuerza e hipertrofia.",
  "Progresion visible semana a semana.",
  "Ambiente motivador y cercano.",
  "Ubicacion comoda en Ciudad Satelite, Maipu.",
];

export function BenefitsSection() {
  return (
    <section className="border-t border-zinc-800 bg-zinc-950 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
          Beneficios de entrenar en GymStar
        </h2>
        <p className="text-sm leading-relaxed text-zinc-300 max-w-3xl">
          Lo que hace distinto entrenar fuerza e hipertrofia en Ciudad Satelite, Maipu es la
          combinacion de atencion cercana, planificacion y ambiente. Estos son algunos de los
          beneficios principales:
        </p>
        <ul className="grid gap-3 text-sm text-zinc-300 sm:grid-cols-2">
          {benefits.map((item) => (
            <li
              key={item}
              className="relative flex items-start gap-3 rounded-2xl border border-violet-500/25 bg-zinc-950/80 px-4 py-3 text-left shadow-[0_0_22px_rgba(15,23,42,0.9)]"
            >
              <span className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/20 text-[0.9rem] text-violet-200">
                •
              </span>
              <span className="text-[0.9rem] leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
