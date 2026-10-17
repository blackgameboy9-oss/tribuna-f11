# Tribuna F11

Código de Tribuna y sus tres juegos. Preparado para un repositorio **privado** de GitHub.

- `sites/tribuna-cuatro-clubes`: noticias, resultados, estadísticas, alineaciones, chat y notificaciones. React/TypeScript, Vinext, Cloudflare Workers y D1.
- `sites/futbol-club-arcade/dist`: trivia (HTML/CSS/JS y medios locales).
- `sites/letra-o-gol/dist`: ahorcado (HTML/CSS/JS y medios locales).
- `sites/tribuna-desafio/dist`: desafíos diarios de River y Boca.

Sitio público: https://tribuna-lvd.netlify.app/

## Trabajar desde otra cuenta

La otra cuenta necesita acceso a este repositorio mediante una integración/herramienta con escritura. Copiarle el enlace público de Tribuna no concede acceso al código ni a la publicación. Abrir primero `AGENTS.md` y `docs/DEPLOYMENT.md`.

## Ejecutar Tribuna localmente

Node 22.13 o posterior y pnpm. Dentro de `sites/tribuna-cuatro-clubes`: `pnpm install --frozen-lockfile`, luego `pnpm dev`. `pnpm build` comprueba la compilación. La base local es independiente de producción; aplicar las migraciones del directorio `drizzle/` antes de probar el chat.

Los tres juegos no requieren build: servir su carpeta `dist/` mediante un servidor HTTP local. Mantener los recursos y sus rutas relativas.

## Publicación

**Subir a GitHub no publica automáticamente en el hosting actual.** Ver `docs/DEPLOYMENT.md`. No sustituir Tribuna por una copia estática: perdería las APIs, el chat y los datos en vivo.
