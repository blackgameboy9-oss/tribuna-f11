# Trabajar en Tribuna F11

- Responder al dueño en español argentino, simple y breve.
- Leer README y docs/DEPLOYMENT.md antes de publicar. No confundir acceso a GitHub con acceso al hosting de Sites.
- Conservar la web pública sin inicio de sesión ChatGPT para visitantes.
- No incluir secretos, tokens, mensajes del chat ni volcados de datos en GitHub.
- Los cuatro proyectos son independientes. Los juegos son estáticos y su código real está en dist/. No ejecutar un build que los reemplace.
- Conservar temas Morado/Noche/Cancha y selección de 1 a 4 clubes.
- No inventar resultados, goles, tablas ni comentarios. Explicar cuando una fuente no cubre un partido (especialmente Olimpo).
- Sitio principal: `node scripts/check-home-render.mjs` después de cambios en la página. Pruebas relevantes en scripts/. `node scripts/check-notifications.mjs` y `node scripts/check-match-sounds.mjs` para avisos y audio.
- Los tests que aceptan fixtures requieren un archivo JSON válido; no asumir que existen archivos de /workspace/scratch/ de sesiones anteriores.
- Cambios pequeños: checks específicos y un build. Evitar reconstruir los otros juegos si no cambiaron.
- Antes de cambios grandes, conservar un punto de restauración. No modificar dominios ni migrar hosting sin instrucción del dueño.
