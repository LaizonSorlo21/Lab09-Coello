import SearchClient from "./SearchClient";

/**
 * Página de búsqueda — punto de entrada (Server Component liviano).
 *
 * La interactividad vive en `SearchClient` (Client-Side Rendering).
 * Aquí solo se renderiza el shell con metadatos estáticos.
 */
export default function SearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
          Renderizado en el cliente (CSR)
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
          Buscar películas y series
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">
          Escribe en el cuadro de búsqueda y los resultados se actualizan en
          tiempo real, sin recargar la página. Filtra por tipo y año, y abre
          cualquier tarjeta para ver el detalle completo en una ventana modal.
        </p>
      </header>

      <SearchClient />
    </div>
  );
}
