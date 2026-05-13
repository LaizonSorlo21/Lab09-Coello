"use client";

import { useState } from "react";
import MovieCard from "./MovieCard";
import MovieModal from "./MovieModal";

export interface MovieGridItem {
  imdbID: string;
  Title: string;
  Year: string;
  Type: string;
  Poster: string;
  imdbRating?: string;
}

interface MovieGridProps {
  items: MovieGridItem[];
}

export default function MovieGrid({ items }: MovieGridProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-white/15 p-10 text-center text-zinc-400">
        No hay resultados para mostrar.
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {items.map((item) => (
          <MovieCard
            key={item.imdbID}
            asButton
            title={item.Title}
            year={item.Year}
            type={item.Type}
            poster={item.Poster}
            rating={item.imdbRating}
            imdbID={item.imdbID}
            onClick={() => setSelectedId(item.imdbID)}
          />
        ))}
      </div>

      <MovieModal
        imdbID={selectedId}
        onClose={() => setSelectedId(null)}
      />
    </>
  );
}
