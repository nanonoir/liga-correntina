import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

let server: Server
let url: string

const PARTIDO = { fecha: 9, local: 'sportivo', visitante: 'alvear', golesLocal: 1, golesVisitante: 3 }

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

async function cargarPartido(body: object): Promise<Response> {
  return fetch(`${url}/partidos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

describe('E2E: partidos', () => {
  it('HU-1 carga un resultado por HTTP y rechaza uno inválido', async () => {
    const ok = await cargarPartido(PARTIDO)
    const invalido = await cargarPartido({ ...PARTIDO, visitante: 'sportivo' })

    expect(ok.status).toBe(201)
    expect(await ok.json()).toMatchObject(PARTIDO)
    expect(invalido.status).toBe(400)
  })

  it('HU-2 consulta los partidos de un equipo y ve el que se cargó', async () => {
    const cargado = await (await cargarPartido({ ...PARTIDO, fecha: 10 })).json()

    const res = await fetch(`${url}/equipos/sportivo/partidos`)
    const lista = await res.json()

    expect(res.status).toBe(200)
    expect(lista).toContainEqual(cargado)
    expect((await fetch(`${url}/equipos/xyz/partidos`)).status).toBe(404)
  })
})
