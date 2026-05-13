import type { Metadata } from "next";
import Link from "next/link";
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
  title: "CineFlix · Galería de Películas y Series",
  description:
    "Galería interactiva de películas y series construida con Next.js (SSR + CSR) usando la API OMDb.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-zinc-100">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-black/40 backdrop-blur-md">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="flex items-center gap-2 font-bold tracking-wide"
            >
              <span className="grid h-9 w-9 place-items-center rounded-md bg-gradient-to-br from-fuchsia-500 to-amber-400 text-black shadow-lg shadow-fuchsia-500/30">
                CF
              </span>
              <span className="text-lg">
                Cine<span className="text-amber-400">Flix</span>
              </span>
            </Link>
            <div className="flex items-center gap-2 text-sm sm:gap-4">
              <Link
                href="/"
                className="rounded-full px-3 py-1.5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
              >
                Inicio (SSR)
              </Link>
              <Link
                href="/search"
                className="rounded-full bg-amber-400 px-3 py-1.5 font-semibold text-black transition hover:bg-amber-300"
              >
                Buscar (CSR)
              </Link>
            </div>
          </nav>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-white/10 bg-black/40 py-6 text-center text-xs text-zinc-500">
          <p>
            Construido con Next.js 16 + Tailwind CSS — Datos:{" "}
            <a
              href="https://www.omdbapi.com"
              className="text-amber-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              OMDb API
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
