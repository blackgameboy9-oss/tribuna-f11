# La Fecha de Tribuna

Juego diario de River y Boca: ocho retos por club, dieciséis por fecha. Tres jugadas con video, recuerdo, once, trayectoria, cronología y El impostor. Sin cuentas ni puntos: el tablero cuenta aciertos y errores.

- Renueva a las 00:00 de Argentina. Archivo finito: seis clips activos (tres River, tres Boca), seis alineaciones ordinarias de liga, veinte impostores, 46 recuerdos, 24 trayectorias y veinte ternas cronológicas. No incorpora material nuevo automáticamente.
- Videos: siempre «¿Cómo terminó esta jugada?». Se reemplazó el banco anterior completo, incluidos Madrid, los Superclásicos y los goles de 2025. Las acciones son de 2021–2023; hay goles, una atajada, un remate afuera, travesaño y una falta que corta una ocasión con expulsión. Se retiraron ambos clips de Banfield sin relato y el centro rechazado de Boca. Se corrigió la definición de Julián Álvarez ante Colón a remate afuera. También puede atacar el rival del club elegido.
- Cada día se exigen tres partidos distintos y tres desenlaces distintos por club, con como máximo un gol. Las posiciones cambian. Si el banco no permite cumplir ambas condiciones, se rechaza el conjunto en vez de repetir partidos. El banco activo es limitado: las seis acciones pueden repetirse en otras fechas.
- MP4 locales H.264/AAC, audio original, reproducción con gesto del usuario, sin iframes. La previa se corta antes del desenlace; la resolución conserva la reacción y/o festejo disponible. Fotogramas revisados antes y después del resultado. No hubo auditoría auditiva: las comprobaciones de audio son de pista y señal.
- Procedencia y puntos de corte en `media-sources.json`. `tools/update-rosters.py` permite reconstruir las alineaciones y los impostores sin alterar otros bancos.
- El once usa partidos comunes de liga de 2014, 2017, 2021 y 2023. Tres titulares ocultos y tres suplentes reales como distractores; fuentes de las fichas al resolver. Se retiraron las finales de Madrid y de la Intercontinental 2000.
- El impostor: cuatro nombres, tres que jugaron en Primera del club y uno que nunca lo hizo. Cada pregunta incluye fuente de trayectoria y fuentes de los tres jugadores reales.
- Migración v6: retira del marcador las respuestas antiguas de video de hoy para permitir responder las jugadas corregidas. Conserva los otros cinco retos, incluido El once y El impostor. Cada nueva respuesta de video guarda el ID del clip; al leerla se verifica ese ID y se recalcula el acierto desde la respuesta. Así un resultado guardado de otro video no se aplica al nuevo.
- El resultado dice «Respuesta correcta/incorrecta» y separa «Elegiste» de «Desenlace del video». Un gol del rival también es gol. La primera ejecución del penal de Troyansky se identifica expresamente: García la atajó; después se repitió por adelantamiento. El remate repetido no forma parte de ese clip.
- Trayectoria acepta apellido o alias sin distinguir tildes o mayúsculas. Cronología ordenable con flechas. Camiseta del día sigue retirada. No hay ranking global ni protección contra modificar almacenamiento/hora del dispositivo.

Validación: `node tests/daily.cjs` verifica 1.920 respuestas en 120 fechas, tres partidos distintos, desenlaces variados y slots independientes, migración, racha, fecha argentina, flujo real de vistas/eventos de los dieciséis retos en un DOM de prueba y duración/pistas de los clips. Regresiones específicas: clic real en Gol para el gol de Unión, reparación de un veredicto guardado erróneo, descarte de respuestas cuyo clip cambió y remate afuera de Julián. QA de medios por fotogramas. No hubo QA en navegador en este entorno.

Public game address: https://tribuna-lvd.netlify.app/la-fecha/
Creator Instagram: https://www.instagram.com/z.valen.zz/ (lateral card, responsive).
