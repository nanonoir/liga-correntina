# React: tarjeta de resultado

**Pedido:** "Quiero ver cada partido en una tarjeta, y que se note quién ganó."

- Datos: `src/data/partidos.json` y `src/data/equipos.json`.
- Dónde: un componente nuevo `src/components/TarjetaPartido.tsx`, mostrado en `src/App.tsx`.
- Ejemplo a seguir: `src/components/ListaEquipos.tsx` y su test.
- E2E: en `e2e/`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev`

## Tarjeta de partido (implementado)

- Cada partido se muestra en una tarjeta: "Fecha N", nombres de equipo y goles. `App` las lista todas.
- El ganador va en negrita con la etiqueta "Ganador". Empate: "Empate". Sin jugar: "- : -".
- Datos de ejemplo: River gana todos sus partidos jugados.
- Probar: `npm test`, `npm run e2e`, o `npm run dev`.
- Spec: `specs/tarjeta-partido/spec.md`.
