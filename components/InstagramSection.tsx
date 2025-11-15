"use client";

import { Instagram } from "lucide-react";
import dynamic from "next/dynamic";
import { motion } from "motion/react";
import Link from "next/link";

const posts = [
  {
    label: "Sesion de fuerza",
    url: "https://www.instagram.com/p/C_vgnpXAGkB/",
  },
  {
    label: "Ambiente GymStar",
    url: "https://www.instagram.com/p/C__X8ykSOwO/",
  },
  {
    label: "Progreso de alumnos",
    url: "https://www.instagram.com/reel/DCxEuhvyfov/",
  },
];

const InstagramEmbedClient = dynamic(
  () => import("react-social-media-embed").then((mod) => mod.InstagramEmbed),
  { ssr: false },
);

export function InstagramSection() {
  return (
    <section className="border-t border-zinc-800 bg-zinc-950 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h2 className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-violet-200">
              <Instagram className="h-4 w-4" />
              Feed Instagram
            </h2>
            <p className="max-w-xl text-xs text-zinc-400">
              Algunos momentos del dia a dia en GymStar. Encuentran mas contenido, videos y
              actualizaciones en nuestro Instagram.
            </p>
          </div>
          <Link
            href="https://instagram.com/GymStarCL"
            target="_blank"
            rel="noreferrer"
            title="Ver perfil de Instagram de GymStarCL"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-50 shadow-[0_0_22px_rgba(79,70,229,0.9)] transition hover:brightness-110 w-fit"
          >
            <Instagram className="h-4 w-4" />
            Ver perfil
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {posts.map((post, index) => (
            <motion.div
              key={post.url}
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group relative flex items-stretch overflow-hidden rounded border border-violet-500/30 bg-zinc-900/95 text-left shadow-[0_0_26px_rgba(15,23,42,0.85)] md:max-w-5xl max-w-sm mx-auto w-full"
            >
              <div className="flex w-full justify-center">
                <InstagramEmbedClient url={post.url} width={"100%"} height={600} captioned />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
