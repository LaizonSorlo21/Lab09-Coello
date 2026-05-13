"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getById, type OMDbDetail } from "../lib/omdb";

interface MovieModalProps {
  imdbID: string | null;
  onClose: () => void;
}

export default function MovieModal({ imdbID, onClose }: MovieModalProps) {
  const [detail, setDetail] = useState<OMDbDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!imdbID) return;

    let cancelled = false;

    async function load(id: string) {
      setLoading(true);
      setError(null);
      setDetail(null);
      try {
        const data = await getById(id);
        if (cancelled) return;
        if (data.Response === "False") {
          setError(data.Error ?? "No se pudo cargar el detalle.");
        } else {
          setDetail(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Error desconocido al cargar.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load(imdbID);

    return () => {
      cancelled = true;
    };
  }, [imdbID]);

  useEffect(() => {
    if (!imdbID) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [imdbID, onClose]);

  if (!imdbID) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl shadow-amber-500/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-black/70 text-xl text-white transition hover:bg-amber-400 hover:text-black"
          aria-label="Cerrar"
        >
          ×
        </button>

        {loading && (
          <div className="flex h-72 items-center justify-center">
            <div className="flex flex-col items-center gap-3 text-zinc-400">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
              <p>Cargando detalles…</p>
            </div>
          </div>
        )}

        {error && (
          <div className="flex h-72 items-center justify-center p-8 text-center">
            <p className="text-red-400">{error}</p>
          </div>
        )}

        {detail && (
          <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-[260px_1fr]">
            <div className="relative mx-auto aspect-[2/3] w-full max-w-[260px] overflow-hidden rounded-xl bg-zinc-800 shadow-lg">
              {detail.Poster && detail.Poster !== "N/A" ? (
                <Image
                  src={detail.Poster}
                  alt={`Póster de ${detail.Title}`}
                  fill
                  sizes="260px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-4 text-center text-sm text-zinc-500">
                  Sin póster disponible
                </div>
              )}
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-amber-400">
                  {detail.Type === "series"
                    ? "Serie"
                    : detail.Type === "episode"
                      ? "Episodio"
                      : "Película"}{" "}
                  · {detail.Year}
                </p>
                <h2 className="mt-1 text-3xl font-bold text-white">
                  {detail.Title}
                </h2>
                <p className="mt-1 text-sm text-zinc-400">
                  {[detail.Rated, detail.Runtime, detail.Genre]
                    .filter((v) => v && v !== "N/A")
                    .join(" · ")}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                {detail.imdbRating && detail.imdbRating !== "N/A" && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-3 py-1 text-sm font-semibold text-amber-400">
                    <span aria-hidden>★</span> {detail.imdbRating} / 10
                  </span>
                )}
                {detail.Metascore && detail.Metascore !== "N/A" && (
                  <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm font-semibold text-emerald-300">
                    Metascore {detail.Metascore}
                  </span>
                )}
                {detail.totalSeasons && (
                  <span className="rounded-full bg-fuchsia-400/10 px-3 py-1 text-sm font-semibold text-fuchsia-300">
                    {detail.totalSeasons} temporadas
                  </span>
                )}
              </div>

              {detail.Plot && detail.Plot !== "N/A" && (
                <p className="text-sm leading-relaxed text-zinc-300">
                  {detail.Plot}
                </p>
              )}

              <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                <Field label="Director" value={detail.Director} />
                <Field label="Reparto" value={detail.Actors} />
                <Field label="Escritor" value={detail.Writer} />
                <Field label="Idioma" value={detail.Language} />
                <Field label="País" value={detail.Country} />
                <Field label="Estreno" value={detail.Released} />
                <Field label="Premios" value={detail.Awards} />
                <Field label="Votos IMDb" value={detail.imdbVotes} />
              </dl>

              <a
                href={`https://www.imdb.com/title/${detail.imdbID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-black transition hover:bg-amber-300"
              >
                Ver en IMDb ↗
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value?: string }) {
  if (!value || value === "N/A") return null;
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-zinc-500">{label}</dt>
      <dd className="text-zinc-200">{value}</dd>
    </div>
  );
}
