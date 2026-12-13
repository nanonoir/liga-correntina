# Revisión: Resultados y partidos

**Módulo:** node
**Revisor:** agente `revisor` (contra `spec.md`, `plan.md`, `general.md` y `node.md`)
**Revisión:** segunda, después de agregar tests de CA-3 y CA-2 y el tipo `PartidoRespuesta`.
**Veredicto:** aprobada con observaciones menores

## Criterios e historias

| ID | Cumplido | Prueba |
|---|---|---|
| CA-1 | Sí | `tests/partidos.test.ts:10` |
| CA-2 | Sí, 5 casos | `tests/partidos.test.ts:18-29` (`it.each`) |
| CA-3 | Sí, 2 tests | `tests/partidos.test.ts:33` y `:42` |
| CA-4 | Sí | `tests/partidos.test.ts:51` |
| HU-1 | Sí | `e2e/partidos.e2e.test.ts:31` |
| HU-2 | Sí | `e2e/partidos.e2e.test.ts:40` |

## Límites, nombres y reglas
Todo cumple: `app.ts` 76 líneas, handler POST de 12 y GET de 7, `validarPartido` de 9, anidamiento máximo 1, tests de 57 y 50 líneas. Sin `any` ni `console.log`; constantes con nombre (`FECHA_MINIMA`, `GOLES_MINIMOS`). Sin código que exista solo para que pase un test.

## Observaciones
1. **Baja** — `tests/partidos.test.ts:18-24`: CA-2 no cubre body vacío, goles como string ni fecha decimal. El código los rechaza.
2. **Baja** — `tests/partidos.test.ts:15`: CA-1 solo prueba que el id no sea 999, no el "máximo actual + 1".
3. **Baja** — `tests/partidos.test.ts:33-40`: el orden ascendente solo es significativo si los datos de River no vienen ya ordenados (el revisor no leyó el JSON).
4. **Baja** — `src/app.ts:38` y `:72`: el texto `'Equipo inexistente'` está duplicado; `general.md` pide constante.
5. **Info** — `src/app.ts`: el estándar sugiere `<recurso>.routes.ts`, pero el plan fija `app.ts` como único archivo.
6. **Info** — `e2e/partidos.e2e.test.ts`: 2 E2E; la spec pide uno por historia.
7. **Info** — `src/app.ts:19`: `fixture` se exporta y ningún test lo usa.

## Resueltas desde la primera revisión
- CA-3 ahora prueba que se incluyen partidos de local y de visitante y que se excluyen los de otros equipos.
- CA-2 incluye goles decimales.
- El test usa el tipo `PartidoRespuesta` en vez de repetir el tipo inline.

No se revisaron `tasks.md` ni la prueba humana (T3).

## Comentario
Muchas gracias por el contenido y la muestra de las buenas practicas, rkt es muy practico. Vamos River campeon
