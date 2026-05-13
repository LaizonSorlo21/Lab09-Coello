import Link from "next/link";
import MovieGrid, { type MovieGridItem } from "./components/MovieGrid";
import { getPopular } from "./lib/omdb";

/**
 * Página principal — Server-Side Rendering (SSR).
 *
 * Justificación SSR:
 * - Esta vista muestra un catálogo de películas populares que es el mismo
 *   para todos los visitantes.
 * - Al renderizarse en el servidor, el HTML llega ya con los datos, lo cual
 *   mejora la primera pintura (FCP), el SEO y reduce el JavaScript enviado
 *   al cliente.
 * - La clave de OMDb permanece en el servidor cuando se hace el fetch del
 *   listado inicial (no hay petición desde el navegador para esta lista).
 * - La función se ejecuta en cada request gracias a `cache: "no-store"` en
 *   el helper, así obtenemos datos frescos sin construir la página en build.
 */
export default async function HomePage() {
  const popular = await getPopular();

  const items: MovieGridItem[] = popular.map((m) => ({
    imdbID: m.imdbID,
    Title: m.Title,
    Year: m.Year,
    Type: m.Type,
    Poster: m.Poster,
    imdbRating: m.imdbRating,
  }));

  const featured = popular[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {featured && (
        <section className="relative mb-12 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900/40 p-6 sm:p-10">
          <div
            className="absolute inset-0 -z-10 opacity-20 blur-3xl"
            style={{
              backgroundImage:
                featured.Poster && featured.Poster !== "N/A"
                  ? `url(${featured.Poster})`
                  : undefined,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                Destacado · Renderizado en el servidor
              </p>
              <h1 className="mt-2 text-3xl font-bold leading-tight text-white sm:text-5xl">
                {featured.Title}
              </h1>
              <p className="mt-2 text-sm text-zinc-400">
                {[featured.Year, featured.Runtime, featured.Genre]
                  .filter((v) => v && v !== "N/A")
                  .join(" · ")}
              </p>
              {featured.Plot && featured.Plot !== "N/A" && (
                <p className="mt-4 line-clamp-4 text-zinc-300">
                  {featured.Plot}
                </p>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/search"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-amber-300"
                >
                  Buscar películas y series →
                </Link>
                <a
                  href={`https://www.imdb.com/title/${featured.imdbID}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-amber-400 hover:text-amber-400"
                >
                  Ver en IMDb ↗
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Populares ahora mismo
            </h2>
            <p className="text-sm text-zinc-400">
              Datos cargados en el servidor con la API OMDb. Haz clic para ver
              detalles.
            </p>
          </div>
        </div>

        <MovieGrid items={items} />
      </section>
    </div>
  );
}
