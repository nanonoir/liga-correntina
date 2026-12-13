# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Resultados y partidos (implementado)

- `POST /partidos`: carga un resultado (`fecha`, `local`, `visitante`, `golesLocal`, `golesVisitante`). Responde `201` con el partido y un `id` generado por el servidor. `400` con `{ error }` si hay equipo inexistente, local = visitante, goles no enteros o negativos, o fecha menor a 1.
- `GET /equipos/{id}/partidos`: partidos del equipo (local o visitante) por fecha ascendente. `404` si el equipo no existe.
- Probar: `npm test`, `npm run e2e`, o `npm run dev` y usar `curl` en `localhost:3000`.
- Spec: `specs/resultados-partidos/spec.md`.
