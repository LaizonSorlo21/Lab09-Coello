"use client";

import { useEffect, useMemo, useState } from "react";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import {
  searchTitles,
  type MediaType,
  type OMDbSearchItem,
} from "../lib/omdb";

/**
 * SearchClient — Client-Side Rendering (CSR).
 *
 * Justificación CSR:
 * - El usuario necesita ver resultados *mientras* escribe, sin recargar la
 *   página. Esto requiere estado (`useState`) y efectos (`useEffect`).
 * - La búsqueda depende del input del usuario, no se puede prerenderizar
 *   en el servidor de forma útil.
 * - Implementamos *debounce* (300ms) para no saturar la API de OMDb mientras
 *   el usuario teclea.
 * - El detalle se carga bajo demanda al pulsar una tarjeta y se muestra en
 *   una ventana modal sobre la misma página.
 */
export default function SearchClient() {
  const [query, setQuery] = useState("marvel");
  const [type, setType] = useState<"" | MediaType>("");
  const [year, setYear] = useState("");

  const [results, setResults] = useState<OMDbSearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedId, setSelectedId] = useState<string | null>(null);

  const trimmedQuery = useMemo(() => query.trim(), [query]);

  useEffect(() => {
    if (trimmedQuery.length < 2) {
      setResults([]);
      setError(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    const timeout = setTimeout(async () => {
      try {
        const data = await searchTitles(trimmedQuery, {
          type: type || undefined,
          year: year || undefined,
        });
        if (cancelled) return;
        if (data.Response === "True" && data.Search) {
          setResults(data.Search);
        } else {
          setResults([]);
          setError(data.Error ?? "Sin resultados.");
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Error desconocido en OMDb.",
          );
          setResults([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [trimmedQuery, type, year]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-zinc-900/60 p-4 shadow-lg shadow-black/20 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">
            🔍
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca películas o series…  (ej. Marvel, Suits, Breaking Bad)"
            className="w-full rounded-xl border border-white/10 bg-black/30 py-3 pl-11 pr-4 text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
          />
        </div>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as "" | MediaType)}
          className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40"
        >
          <option value="">Todos</option>
          <option value="movie">Películas</option>
          <option value="series">Series</option>
          <option value="episode">Episodios</option>
        </select>
        <input
          type="text"
          inputMode="numeric"
          pattern="\d*"
          maxLength={4}
          value={year}
          onChange={(e) => setYear(e.target.value.replace(/\D/g, ""))}
          placeholder="Año"
          className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/40 sm:w-28"
        />
      </div>

      <div className="flex items-center justify-between text-sm text-zinc-400">
        <span>
          {loading
            ? "Buscando…"
            : results.length > 0
              ? `${results.length} resultado${results.length === 1 ? "" : "s"}`
              : trimmedQuery.length < 2
                ? "Escribe al menos 2 caracteres"
                : "Sin resultados"}
        </span>
        {error && <span className="text-red-400">{error}</span>}
      </div>

      {loading && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="aspect-[2/3] animate-pulse rounded-xl border border-white/5 bg-zinc-900/60"
            />
          ))}
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="animate-fade-in grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {results.map((item) => (
            <MovieCard
              key={item.imdbID}
              asButton
              imdbID={item.imdbID}
              title={item.Title}
              year={item.Year}
              type={item.Type}
              poster={item.Poster}
              onClick={() => setSelectedId(item.imdbID)}
            />
          ))}
        </div>
      )}

      <MovieModal
        imdbID={selectedId}
        onClose={() => setSelectedId(null)}
      />
    </div>
  );
}
