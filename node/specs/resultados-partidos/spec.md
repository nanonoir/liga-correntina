# Resultados y partidos

**Módulo:** node
**Estado:** implementada

## Problema
Cargar el resultado de un partido y consultar los partidos de un equipo.

## Decisiones
- POST valida: equipos existentes, local distinto de visitante, goles enteros ≥ 0, fecha entero ≥ 1 → 400.
- El id lo genera el servidor (máximo actual + 1); se ignora el del body. POST responde 201 con el partido.
- GET de equipo inexistente → 404; equipo sin partidos → 200 con `[]`.
- GET devuelve partidos como local o visitante, ordenados por `fecha` ascendente, misma forma del partido.
- Error: `{ "error": "mensaje" }`.
- Supuestos: no se controlan partidos duplicados; datos en memoria.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | Organizador | cargar el resultado de un partido | registrar lo jugado |
| HU-2 | Hincha | ver los partidos de un equipo | seguir su campaña |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido válido | hago POST /partidos | 201 con el partido y un id nuevo |
| CA-2 | HU-1 | equipo inexistente, mismo equipo, goles o fecha inválidos | hago POST /partidos | 400 con `{ error }` |
| CA-3 | HU-2 | un equipo con partidos | hago GET /equipos/{id}/partidos | 200 con sus partidos (local o visitante) por fecha ascendente |
| CA-4 | HU-2 | un equipo inexistente | hago GET /equipos/{id}/partidos | 404 con `{ error }` |

## Fuera de alcance
- Partidos duplicados, persistencia, resultado calculado (ganó/empató/perdió), editar o borrar partidos.
