# Mejoras para el público · 17 de octubre de 2026

- Agenda de ayer/hoy/mañana y calendario ±31 días; 12 competiciones, filtro por estado, clubes favoritos y partidos seguidos. Las fechas se agrupan por Argentina, incluso en partidos posteriores a medianoche UTC.
- Búsqueda de clubes del catálogo y competiciones. Explorar un club no reemplaza los favoritos; se puede añadir respetando el máximo de cuatro. Desde su vista se consultan tablas y noticias.
- Hasta ocho partidos seguidos guardados en el navegador. El centro de avisos incluye estos partidos con Tribuna abierta. La primera consulta establece la referencia: no anuncia goles anteriores al seguimiento. Push para partidos individuales no está habilitado.
- Agenda: fuente, hora de consulta, avisos de caché y fallos parciales. Centro del partido: disponibilidad de formaciones, estadísticas y cronología. No se inventan datos faltantes.
- Pestaña Previa con cinco resultados anteriores por equipo, cinco enfrentamientos y posiciones publicadas. Excluye encuentros posteriores al partido consultado. No reconstruye posiciones históricas ni inventa objetivos. Canales solo si la fuente los identifica expresamente para Argentina.
- Los tres juegos ofrecen copiar, compartir nativamente (cuando el navegador lo admite) y descargar un cartel PNG del resultado. Sin revelar respuestas. La Fecha conserva su renovación diaria y rachas; no se añadió un ranking público.

Validación: TypeScript, build de producción, pruebas de fechas/validación/datos ausentes/previa, compartir-copiar-descargar, y regresión de La Fecha (1.920 respuestas, 120 fechas y flujo de los 16 retos). La prueba de migración ahora fija su reloj para no depender del día en que se ejecute. QA visual en navegador no disponible en este entorno. Reglas responsive añadidas para 700 px o menos.

Los dominios, el acceso público y el hosting actual se conservan. GitHub no publica automáticamente en Sites.
