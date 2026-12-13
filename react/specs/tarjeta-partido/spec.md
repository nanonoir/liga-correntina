# Tarjeta de partido

**Módulo:** react
**Estado:** implementada

## Problema
Ver cada partido en una tarjeta y que se note quién ganó.

## Decisiones
- La tarjeta muestra "Fecha N", nombres de equipo (no ids) y goles.
- Ganador: nombre en negrita (`<strong>`) y etiqueta "Ganador".
- Datos: los resultados de `partidos.json` se ajustaron para que River gane todos sus partidos jugados (ids 1 y 5). No hay regla especial en el código.
- Empate: ninguno destacado y etiqueta "Empate".
- Partido sin jugar (goles null): resultado "- : -", sin ganador ni etiqueta.
- `App` muestra todos los partidos en una lista de tarjetas.
- Supuesto: sin estilos nuevos; el destaque es semántico (negrita + texto).

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | Hincha | ver cada partido en una tarjeta con su resultado | saber cómo salió |
| HU-2 | Hincha | que se note quién ganó | verlo de un vistazo |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido jugado | se muestra la tarjeta | aparece "Fecha N", los nombres de ambos equipos y los goles |
| CA-2 | HU-2 | un partido jugado con ganador | se muestra la tarjeta | el ganador está en negrita y marcado "Ganador" |
| CA-3 | HU-2 | un partido empatado | se muestra la tarjeta | ningún equipo se destaca y aparece "Empate" |
| CA-4 | HU-1 | un partido sin jugar (goles null) | se muestra la tarjeta | aparece "- : -" y no hay "Ganador" ni "Empate" |

## Fuera de alcance
- Estilos visuales nuevos, filtros por fecha, tabla de posiciones, edición de resultados.
