# NEGOCIOS360WEB

Sitio institucional oficial de NEGOCIOS360, desarrollado con Astro y salida estática.

## Requisitos
- Node.js LTS
- npm

## Comandos
- `npm install`: instala dependencias.
- `npm run dev`: inicia el servidor local.
- `npm run check`: valida componentes y tipos.
- `npm run build`: genera el sitio en `dist/`.
- `npm run preview`: previsualiza la compilación.

## Estructura
- `src/components`: componentes reutilizables.
- `src/layouts`: estructura compartida.
- `src/pages`: rutas del sitio.
- `src/data`: contenido institucional y catálogo.
- `src/styles`: estilos globales.
- `public`: recursos estáticos.

## Configuración pendiente
El número comercial de WhatsApp debe cargarse en `src/data/company.js` antes de habilitar el contacto comercial.

Los estados de los productos deben mantenerse actualizados. No anunciar como disponible una funcionalidad que todavía no esté lista para contratar.

## Ramas
- `main`: versión estable.
- `develop`: integración del desarrollo.
- `feature/*`: funcionalidades aisladas.
