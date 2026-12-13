# Plan: Tarjeta de partido

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `src/components/TarjetaPartido.tsx` (el README del módulo pide además mostrarla en `src/App.tsx`: cambio mínimo de integración).

## Enfoque
- `TarjetaPartido({ partido, equipos })`: busca los nombres por id y calcula el resultado.
- Función pura `resolverGanador(partido)` en el mismo archivo: `local | visitante | empate | pendiente`.
- Ganador dentro de `<strong>` con texto "Ganador"; empate muestra "Empate"; pendiente muestra "- : -".
- `App` recorre `partidos.json` y renderiza una tarjeta por partido (`key` = id).

## Estándares que aplican
- Componente ≤ 60 líneas, props ≤ 5, `import type`, sin `any`, key estable, test por rol/texto.

## Riesgos y casos borde
- Goles `0` no deben tratarse como null (usar `=== null`).
- Id de equipo sin nombre: se muestra el id.
