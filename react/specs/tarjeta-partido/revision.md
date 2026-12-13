# Revisión: Tarjeta de partido

**Módulo:** react
**Revisor:** agente `revisor` (contra `spec.md`, `plan.md`, `general.md` y `react.md`)
**Revisión:** tercera, después de pasar los textos a constantes y agregar los tests de goles 0 y equipo sin nombre.
**Veredicto:** aprobada con observaciones menores

## Criterios e historias

| ID | Cumplido | Prueba |
|---|---|---|
| CA-1 | Sí | `TarjetaPartido.test.tsx:14`, y casos borde en `:23` (goles 0) y `:30` (equipo sin nombre) |
| CA-2 | Sí | `TarjetaPartido.test.tsx:36` |
| CA-3 | Sí | `TarjetaPartido.test.tsx:44` |
| CA-4 | Sí | `TarjetaPartido.test.tsx:52` |
| HU-1 | Sí | `e2e/tarjetas.spec.ts:3` (12 tarjetas, Fecha 1, Camba Cuá FC, "1 : 2") |
| HU-2 | Sí | `e2e/tarjetas.spec.ts:13` (River Plate en `<strong>` con "Ganador") |

## Código, datos y límites
River gana el partido 1 (Camba 1-2 River) y el 5 (River 2-0 Mandiyú). `partidos.json` tiene un empate y cuatro partidos sin jugar. `=== null` bien usado; `App` usa `key={partido.id}` con integración mínima. Componente de 14 líneas, 2 props, funciones de 7 líneas o menos, archivo de 44, test de 59, anidamiento 0. Sin `any`; `import type` correcto; textos y separador ya son constantes. Sin código que exista solo para que pase un test.

## Observaciones
1. **Baja** — `TarjetaPartido.tsx:22`: `NombreEquipo` es un segundo componente en el archivo; `react.md` pide uno por archivo. Está sin exportar y se usa dos veces.
2. **Baja** — `TarjetaPartido.tsx:33`: línea de unos 120 caracteres; conviene extraer el marcador a una función (`formatearMarcador`).
3. **Baja** — `TarjetaPartido.test.tsx:36` y `:44`: varios `expect` por test; `general.md` pide una sola cosa por test. Coherente con el criterio.
4. **Baja** — `e2e/tarjetas.spec.ts:3,13,15,17`: 2 E2E (uno por historia); `locator('strong')` en vez de rol y `getByRole('article')` sin acotar a la región "Partidos".
5. **Info** — Literales como `'Camba Cuá FC'` y `'Fecha 1'` en los tests: aceptables.

## Resueltas desde la revisión anterior
- Textos "Ganador", "Empate", "Fecha" y separador de goles pasaron a constantes.
- Tests de goles 0 y de equipo sin nombre agregados dentro de CA-1.
- Líneas en blanco sobrantes eliminadas.

No se revisaron `tasks.md` ni la prueba humana, y el revisor no corrió los tests.

## Comentario
Muchas gracias por el contenido y la muestra de las buenas practicas, rkt es muy practico. Vamos River campeon
