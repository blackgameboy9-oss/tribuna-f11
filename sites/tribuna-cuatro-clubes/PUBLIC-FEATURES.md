# Mejoras para el público · 17 de octubre de 2026

- Agenda de ayer/hoy/mañana y calendario ±31 días; 12 competiciones, filtro por estado, clubes favoritos y partidos seguidos. Las fechas se agrupan por Argentina, incluso en partidos posteriores a medianoche UTC.
- Búsqueda de clubes del catálogo y competiciones. Explorar un club no reemplaza los favoritos; se puede añadir respetando el máximo de cuatro. Desde su vista se consultan tablas y noticias.
- Hasta ocho partidos seguidos guardados en el navegador. El centro de avisos incluye estos partidos con Tribuna abierta. La primera consulta establece la referencia: no anuncia goles anteriores al seguimiento. Push para partidos individuales no está habilitado.
- Agenda: fuente, hora de consulta, avisos de caché y fallos parciales. Centro del partido: disponibilidad de formaciones, estadísticas y cronología. No se inventan datos faltantes.
- Pestaña Previa con cinco resultados anteriores por equipo, cinco enfrentamientos y posiciones publicadas. Excluye encuentros posteriores al partido consultado. No reconstruye posiciones históricas ni inventa objetivos. Canales solo si la fuente los identifica expresamente para Argentina.
- Los tres juegos ofrecen copiar, compartir nativamente (cuando el navegador lo admite) y descargar un cartel PNG del resultado. Sin revelar respuestas. La Fecha conserva su renovación diaria y rachas; no se añadió un ranking público.

Validación: TypeScript, build de producción, pruebas de fechas/validación/datos ausentes/previa, compartir-copiar-descargar, y regresión de La Fecha (1.920 respuestas, 120 fechas y flujo de los 16 retos). La prueba de migración ahora fija su reloj para no depender del día en que se ejecute. QA visual en navegador no disponible en este entorno. Reglas responsive añadidas para 700 px o menos.

Los dominios, el acceso público y el hosting actual se conservan. GitHub no publica automáticamente en Sites.

## Posiciones, asistencias y agenda plegable

- Distintivos de posición doméstica junto a equipos en agenda, clubes, resultados y centro del partido. Tocarlos abre la tabla; los títulos de cada liga en la agenda también tienen «Ver tabla». Selector de competiciones, zonas y actualización de la tabla sin cambiar favoritos. En partidos antiguos el puesto es el actual, no una reconstrucción histórica.
- Posiciones agrupadas en consultas por lotes y caché por liga, cada 60 s en el navegador. No se toma una posición de Champions como si fuera de la liga local. Olimpo muestra la eliminatoria informada en vez de presentar su antigua zona como vigente. «Pos. —» significa dato no publicado o competición sin cobertura, no último puesto.
- Asistencias por gol cuando hay atribución explícita y jugador identificado. También se muestran los totales por jugador publicados en las estadísticas del encuentro, sin asignarlos a un gol arbitrario. Las tandas, penales y goles en contra no reciben asistentes inferidos. Se enriquecen los seis resultados recientes/en vivo del club para mostrar los datos disponibles.
- Flecha Mostrar/Ocultar en la agenda; preferencia guardada en este navegador. La agenda deja de consultar partidos mientras está plegada.
- Fuente actual conservada. Las alternativas gratuitas revisadas tienen retrasos o cuotas que no garantizan mejorar un marcador público con varias ligas. No se contrataron planes ni se crearon cuentas nuevas.
