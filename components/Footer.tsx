import Image from "next/image";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 px-4 py-8 text-xs text-zinc-400 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="relative inline-flex h-8 w-8 overflow-hidden rounded-full border border-violet-400/70 bg-zinc-950 shadow-[0_0_18px_rgba(79,70,229,0.8)]">
            <Image
              src="/assets/logo.jpg"
              alt="Logo GymStar"
              title="Logo GymStar Ciudad Satelite, Maipu"
              fill
              sizes="32px"
              className="object-cover"
            />
          </span>
          <div className="leading-tight">
            <p className="font-semibold text-zinc-100">GymStar</p>
            <p className="text-[0.7rem] text-zinc-400">
              El Alcazar Pte. 1658, Ciudad Satelite, Maipu · @GymStarCL
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-[0.7rem]">
          <nav className="flex flex-wrap items-center gap-3">
            <a href="#inicio" title="Volver al inicio" className="hover:text-violet-300">
              Inicio
            </a>
            <a href="#planes" title="Ver planes y precios" className="hover:text-violet-300">
              Planes
            </a>
            <a href="#horarios" title="Ver horarios de entrenamiento" className="hover:text-violet-300">
              Horarios
            </a>
            <a href="#contacto" title="Ir a la seccion de contacto" className="hover:text-violet-300">
              Contacto
            </a>
          </nav>
          <p className="text-zinc-500">
            © {currentYear} GymStar. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
