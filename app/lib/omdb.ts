/**
 * Cliente para la API pública de OMDb.
 * Las funciones usan `fetch` global, por lo que pueden ejecutarse
 * tanto en el servidor (Server Components / SSR) como en el navegador
 * (Client Components / CSR).
 */

const API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY ?? "f1def80d";
const BASE_URL = "https://www.omdbapi.com";

export type MediaType = "movie" | "series" | "episode";

export interface OMDbSearchItem {
  Title: string;
  Year: string;
  imdbID: string;
  Type: MediaType;
  Poster: string;
}

export interface OMDbSearchResponse {
  Search?: OMDbSearchItem[];
  totalResults?: string;
  Response: "True" | "False";
  Error?: string;
}

export interface OMDbRating {
  Source: string;
  Value: string;
}

export interface OMDbDetail {
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: OMDbRating[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  imdbID: string;
  Type: MediaType;
  totalSeasons?: string;
  Response: "True" | "False";
  Error?: string;
}

function buildUrl(params: Record<string, string>): string {
  const query = new URLSearchParams({ apikey: API_KEY, ...params });
  return `${BASE_URL}/?${query.toString()}`;
}

export async function searchTitles(
  query: string,
  options: { type?: MediaType; year?: string; page?: number } = {},
): Promise<OMDbSearchResponse> {
  if (!query.trim()) {
    return { Response: "False", Error: "Sin término de búsqueda" };
  }

  const params: Record<string, string> = { s: query.trim() };
  if (options.type) params.type = options.type;
  if (options.year) params.y = options.year;
  if (options.page) params.page = String(options.page);

  const res = await fetch(buildUrl(params), { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`OMDb respondió con estado ${res.status}`);
  }
  return (await res.json()) as OMDbSearchResponse;
}

export async function getByTitle(
  title: string,
  year?: string,
): Promise<OMDbDetail> {
  const params: Record<string, string> = { t: title, plot: "full" };
  if (year) params.y = year;

  const res = await fetch(buildUrl(params), { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`OMDb respondió con estado ${res.status}`);
  }
  return (await res.json()) as OMDbDetail;
}

export async function getById(id: string): Promise<OMDbDetail> {
  const res = await fetch(buildUrl({ i: id, plot: "full" }), {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`OMDb respondió con estado ${res.status}`);
  }
  return (await res.json()) as OMDbDetail;
}

/**
 * IDs curados de películas/series populares para la portada (SSR).
 * Se usan IDs fijos para garantizar un grid consistente y bonito.
 */
export const POPULAR_IDS: string[] = [
  "tt0848228", // The Avengers
  "tt0468569", // The Dark Knight
  "tt1375666", // Inception
  "tt0944947", // Game of Thrones
  "tt4154796", // Avengers: Endgame
  "tt0903747", // Breaking Bad
  "tt15398776", // Oppenheimer
  "tt1517268", // Barbie
  "tt6710474", // Everything Everywhere All at Once
  "tt7286456", // Joker
  "tt9362722", // Spider-Man: Across the Spider-Verse
  "tt10872600", // Spider-Man: No Way Home
];

export async function getPopular(): Promise<OMDbDetail[]> {
  const results = await Promise.all(POPULAR_IDS.map((id) => getById(id)));
  return results.filter((item) => item.Response === "True");
}
