"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";

const images = [
  { src: "/assets/gym-02.jpg", label: "Zona de fuerza" },
  { src: "/assets/gym-03.jpg", label: "Bancas y barras" },
  { src: "/assets/gym-04.jpg", label: "Espacio accesorios" },
  { src: "/assets/gym-05.jpg", label: "Ambiente privado" },
];

export function FacilitiesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeImage =
    activeIndex !== null ? images[(activeIndex + images.length) % images.length] : null;

  const openAt = (index: number) => {
    setActiveIndex(index);
  };

  const close = () => setActiveIndex(null);

  const goNext = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex + 1) % images.length);
  };

  const goPrev = () => {
    if (activeIndex === null) return;
    setActiveIndex((activeIndex - 1 + images.length) % images.length);
  };

  return (
    <section
      id="instalaciones"
      className="border-t border-zinc-800 bg-zinc-950 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="max-w-3xl space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            Instalaciones
          </h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            GymStar es un gimnasio de barrio, pequeno pero completo, pensado para entrenar fuerza de verdad. Contamos con jaulas, bancas, barras, discos, mancuernas y espacio para ejercicios accesorios, en un ambiente privado y seguro.
          </p>
          <ul className="mt-2 space-y-2 text-sm text-zinc-300">
            <li>Zona de fuerza con jaula y bancas.</li>
            <li>Pesos libres y mancuernas.</li>
            <li>Espacio semi abierto con luz natural.</li>
            <li>Ambiente tranquilo, sin multitudes.</li>
          </ul>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {images.map((item, index) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.25, delay: index * 0.05 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="group relative h-40 cursor-pointer overflow-hidden rounded-xl border border-violet-500/25 bg-zinc-900/80 shadow-[0_0_26px_rgba(15,23,42,0.85)]"
              onClick={() => openAt(index)}
            >
              <Image
                src={item.src}
                alt={item.label}
                title={item.label}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.12] group-hover:translate-x-1 group-hover:-translate-y-1"
                quality={75}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="relative flex h-full items-end p-3 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-zinc-50">
                <span className="rounded-sm bg-black/60 px-2 py-1 text-[0.65rem]">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4"
          onClick={close}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-violet-500/40 bg-zinc-950 shadow-[0_0_60px_rgba(15,23,42,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeImage.src}
              alt={activeImage.label}
              title={activeImage.label}
              width={1600}
              height={900}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={goPrev}
              className="absolute left-4 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-sm font-semibold text-zinc-50 ring-1 ring-zinc-600/70 transition hover:bg-black"
            >
              {"<"}
            </button>
            <button
              type="button"
              onClick={goNext}
              className="absolute right-4 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-sm font-semibold text-zinc-50 ring-1 ring-zinc-600/70 transition hover:bg-black"
            >
              {">"}
            </button>
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 pb-4 pt-16 text-xs text-zinc-200">
              <span className="rounded-sm bg-black/60 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em]">
                {activeImage.label}
              </span>
              <button
                type="button"
                onClick={close}
                className="rounded-full bg-zinc-900/80 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-zinc-200 hover:bg-zinc-800"
              >
                Cerrar
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
