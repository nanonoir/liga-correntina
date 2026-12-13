# Plan: Resultados y partidos

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `src/app.ts`

## Enfoque
- Funciones chicas: `validarPartido`, `siguienteId`, `partidosDeEquipo`; los handlers solo validan, llaman y responden.
- POST: validar body → crear con id nuevo → push a `fixture` → 201.
- GET: buscar equipo en `equipos` (404 si no) → filtrar `fixture` por local/visitante → ordenar por `fecha`.

## Estándares que aplican
- Handler ≤ 15 líneas, función ≤ 20, archivo ≤ 150. Sin `any`. Error `{ error }` en español.

## Riesgos y casos borde
- Body vacío o campos de tipo incorrecto (strings, decimales, negativos).
- `fixture` es compartido entre tests: los tests no deben depender del conteo total.
