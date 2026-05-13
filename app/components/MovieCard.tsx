import Image from "next/image";

interface MovieCardProps {
  title: string;
  year: string;
  type: string;
  poster: string;
  imdbID: string;
  rating?: string;
  onClick?: () => void;
  asButton?: boolean;
}

function PosterImage({ poster, title }: { poster: string; title: string }) {
  if (!poster || poster === "N/A") {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900 p-4 text-center text-xs text-zinc-500">
        Sin póster disponible
      </div>
    );
  }
  return (
    <Image
      src={poster}
      alt={`Póster de ${title}`}
      fill
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
      className="object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export default function MovieCard({
  title,
  year,
  type,
  poster,
  rating,
  onClick,
  asButton = false,
}: MovieCardProps) {
  const content = (
    <>
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-800">
        <PosterImage poster={poster} title={title} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <div className="absolute top-2 right-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-400 backdrop-blur">
          {type === "series" ? "Serie" : type === "episode" ? "Episodio" : "Película"}
        </div>
        {rating && rating !== "N/A" && (
          <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 text-xs font-semibold text-amber-400 backdrop-blur">
            <span aria-hidden>★</span>
            {rating}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1 p-3">
        <h3 className="line-clamp-2 text-sm font-semibold text-white">
          {title}
        </h3>
        <p className="text-xs text-zinc-400">{year}</p>
      </div>
    </>
  );

  const className =
    "group flex w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-zinc-900/60 text-left shadow-lg shadow-black/30 transition hover:-translate-y-1 hover:border-amber-400/60 hover:shadow-amber-500/10";

  if (asButton) {
    return (
      <button type="button" onClick={onClick} className={className}>
        {content}
      </button>
    );
  }

  return <div className={className}>{content}</div>;
}
