"use client";

import Image from "next/image";
import { motion } from "motion/react";

const jojoImages = [
  {
    src: "/assets/jojo-01.png",
    label: "Pose JoJo 1",
  },
  {
    src: "/assets/jojo-02.png",
    label: "Pose JoJo 2",
  },
  {
    src: "/assets/jojo-03.png",
    label: "Pose JoJo 3",
  },
];

export function JojoInspirationSection() {

  return (
    <section className="border-t border-zinc-800 bg-zinc-950 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-200">
              Inspiracion JoJo
            </h2>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {jojoImages.map((item) => (
            <motion.button
              key={item.src}
              type="button"
              whileHover={{ y: -6, scale: 1.03 }}
              className="group relative flex h-44 items-stretch rounded-2xl border border-violet-500/30 bg-zinc-900/95 text-left shadow-[0_0_26px_rgba(15,23,42,0.85)]"
            >
              <Image
                src={item.src}
                alt={item.label}
                title={item.label}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-contain transition-transform duration-300 ease-out group-hover:scale-[1.12] group-hover:-translate-y-1 group-hover:translate-x-1"
                quality={75}
              />
              <motion.div
                whileHover={{
                  scale: 1.04,
                  boxShadow: "0 0 36px rgba(196,181,253,0.9)",
                }}
                className="pointer-events-none absolute inset-2 rounded-2xl border border-violet-300/60"
              />
              <div className="pointer-events-none absolute bottom-2 left-2 rounded-sm bg-black/70 px-2 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-violet-100">
                {item.label}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
