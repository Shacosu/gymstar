import { Clock } from "lucide-react";

export function ScheduleSection() {
  return (
    <section
      id="horarios"
      className="border-t border-zinc-800 bg-zinc-950 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="max-w-3xl space-y-4">
          <h2 className="inline-flex items-center gap-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            <Clock className="h-5 w-5 text-violet-300" />
            Horarios
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3 rounded-2xl border border-violet-500/30 bg-zinc-950/95 px-6 py-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-100">
              Lunes a viernes
            </h3>
            <div className="text-sm text-zinc-300">
              <p className="font-semibold text-zinc-100">Bloques AM</p>
              <p>9:00 y 11:00</p>
            </div>
            <div className="text-sm text-zinc-300">
              <p className="font-semibold text-zinc-100">Bloques PM</p>
              <p>18:00 y 20:00</p>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-violet-500/30 bg-zinc-950/95 px-6 py-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-100">
              Sabado, domingo y festivos
            </h3>
            <div className="text-sm text-zinc-300">
              <p className="font-semibold text-zinc-100">Bloques AM</p>
              <p>9:00 y 11:00</p>
            </div>
          </div>
        </div>

        <p className="max-w-3xl text-sm leading-relaxed text-zinc-300">
          Trabajamos con cupos limitados: maximo 4 alumnos por sesion, con la opcion de 1 alumno adicional de sobrecupo. Todas las sesiones se agendan con reserva previa.
        </p>
      </div>
    </section>
  );
}
