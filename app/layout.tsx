import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "GymStar | Entrenamiento de fuerza e hipertrofia en Ciudad Satelite, Maipu",
  description:
    "Gimnasio de fuerza e hipertrofia en Ciudad Satelite, Maipu. Entrenamientos guiados, cupos limitados, horarios estructurados y primera sesion gratuita. Unete a GymStar.",
  metadataBase: new URL("https://gymstar.cl"),
  keywords: [
    "gimnasio fuerza",
    "gimnasio hipertrofia",
    "gimnasio Ciudad Satelite",
    "gimnasio Maipu",
    "entrenamiento de fuerza",
    "entrenamiento hipertrofia",
    "gym fuerza Ciudad Satelite Maipu",
  ],
  alternates: {
    canonical: "https://gymstar.cl",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: "GymStar" }],
  creator: "GymStar",
  publisher: "GymStar",
  openGraph: {
    title:
      "GymStar | Entrenamiento de fuerza e hipertrofia en Ciudad Satelite, Maipu",
    description:
      "Gimnasio de fuerza e hipertrofia en Ciudad Satelite, Maipu. Entrenamientos guiados, cupos limitados, horarios estructurados y primera sesion gratuita. Unete a GymStar.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950 text-zinc-50`}
      >
        {children}
      </body>
    </html>
  );
}
