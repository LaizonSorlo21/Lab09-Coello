# CineFlix — Galería de Películas y Series (SSR + CSR)

Aplicación construida con **Next.js 16 (App Router)**, **React 19**,
**TypeScript** y **Tailwind CSS 4**. Consume la API pública de
[OMDb](https://www.omdbapi.com).

## Vistas

| Ruta       | Estrategia | Descripción                                                                            |
| ---------- | ---------- | -------------------------------------------------------------------------------------- |
| `/`        | **SSR**    | Listado de películas/series populares renderizado en el servidor. HTML llega con datos. |
| `/search`  | **CSR**    | Búsqueda interactiva en tiempo real con `useState` + `useEffect` y modal de detalles.   |

## Justificación SSR vs CSR

### Página principal (`/`) — SSR

- Contenido **igual para todos** los usuarios → cachear/renderizar en
  servidor mejora FCP y SEO.
- El fetch de los IDs populares ocurre **en el servidor**, así no enviamos
  bundles JS extra para cargar esta lista.
- Se usa `cache: "no-store"` para tener datos siempre frescos en cada
  petición (Next 16 ya no cachea `fetch` por defecto).

### Búsqueda (`/search`) — CSR

- La búsqueda **depende del input** del usuario en tiempo real → necesita
  estado y efectos del cliente.
- Se aplica **debounce de 300 ms** dentro de `useEffect` para no saturar la
  API.
- El modal de detalles se carga **bajo demanda** desde el navegador con la
  misma función helper (`getById`) gracias a `fetch` global.

## Estructura

```
app/
├── layout.tsx          # Layout raíz (navbar + footer)
├── page.tsx            # SSR — populares
├── globals.css
├── search/
│   ├── page.tsx        # Wrapper SSR ligero
│   └── SearchClient.tsx# 'use client' — búsqueda interactiva
├── components/
│   ├── MovieCard.tsx   # Tarjeta de póster
│   ├── MovieGrid.tsx   # 'use client' — grid + estado del modal
│   └── MovieModal.tsx  # 'use client' — modal con detalles completos
└── lib/
    └── omdb.ts         # Cliente OMDb (search / byId / byTitle)
```

## API Key

La clave de OMDb se lee de `process.env.NEXT_PUBLIC_OMDB_API_KEY` y, si no
existe, usa la clave de demostración (`f1def80d`) provista en el enunciado.

Para usar tu propia key crea `.env.local`:

```
NEXT_PUBLIC_OMDB_API_KEY=tuClaveAqui
```

## Scripts

```bash
npm run dev      # Desarrollo
npm run build    # Build de producción
npm run start    # Servir build
```
