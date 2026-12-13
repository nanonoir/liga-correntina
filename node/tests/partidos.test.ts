import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

type PartidoRespuesta = { fecha: number; local: string; visitante: string }

const PARTIDO_VALIDO = { fecha: 9, local: 'alvear', visitante: 'curupay', golesLocal: 2, golesVisitante: 0 }

describe('POST /partidos', () => {
  it('CA-1 crea el partido con id nuevo y responde 201', async () => {
    const res = await request(app).post('/partidos').send({ ...PARTIDO_VALIDO, id: 999 })

    expect(res.status).toBe(201)
    expect(res.body).toMatchObject(PARTIDO_VALIDO)
    expect(res.body.id).not.toBe(999)
  })

  it.each([
    ['equipo inexistente', { ...PARTIDO_VALIDO, local: 'xyz' }],
    ['mismo equipo', { ...PARTIDO_VALIDO, visitante: 'alvear' }],
    ['goles negativos', { ...PARTIDO_VALIDO, golesLocal: -1 }],
    ['goles decimales', { ...PARTIDO_VALIDO, golesVisitante: 1.5 }],
    ['fecha invalida', { ...PARTIDO_VALIDO, fecha: 0 }],
  ])('CA-2 responde 400 con %s', async (_caso, body) => {
    const res = await request(app).post('/partidos').send(body)

    expect(res.status).toBe(400)
    expect(res.body.error).toEqual(expect.any(String))
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-3 devuelve los partidos del equipo por fecha ascendente', async () => {
    const res = await request(app).get('/equipos/river/partidos')
    const fechas = res.body.map((p: PartidoRespuesta) => p.fecha)

    expect(res.status).toBe(200)
    expect(res.body.length).toBeGreaterThan(0)
    expect(fechas).toEqual([...fechas].sort((a, b) => a - b))
  })

  it('CA-3 incluye partidos de local y de visitante y excluye los de otros equipos', async () => {
    const res = await request(app).get('/equipos/river/partidos')
    const partidos: PartidoRespuesta[] = res.body

    expect(partidos.every((p) => p.local === 'river' || p.visitante === 'river')).toBe(true)
    expect(partidos.some((p) => p.local === 'river')).toBe(true)
    expect(partidos.some((p) => p.visitante === 'river')).toBe(true)
  })

  it('CA-4 responde 404 si el equipo no existe', async () => {
    const res = await request(app).get('/equipos/xyz/partidos')

    expect(res.status).toBe(404)
    expect(res.body.error).toEqual(expect.any(String))
  })
})
