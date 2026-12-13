import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

type Partido = {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}
type NuevoPartido = Omit<Partido, 'id'>

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

const FECHA_MINIMA = 1
const GOLES_MINIMOS = 0

function esEntero(valor: unknown, minimo: number): boolean {
  return Number.isInteger(valor) && (valor as number) >= minimo
}

function existeEquipo(id: unknown): boolean {
  return equipos.some((equipo) => equipo.id === id)
}

// Devuelve el mensaje de error, o null si el partido es válido.
function validarPartido(body: Partial<NuevoPartido>): string | null {
  if (!existeEquipo(body.local) || !existeEquipo(body.visitante)) return 'Equipo inexistente'
  if (body.local === body.visitante) return 'Un equipo no puede jugar contra sí mismo'
  if (!esEntero(body.golesLocal, GOLES_MINIMOS) || !esEntero(body.golesVisitante, GOLES_MINIMOS)) {
    return 'Los goles deben ser enteros mayores o iguales a 0'
  }
  if (!esEntero(body.fecha, FECHA_MINIMA)) return 'La fecha debe ser un entero mayor o igual a 1'
  return null
}

function siguienteId(): number {
  return Math.max(0, ...fixture.map((partido) => partido.id)) + 1
}

function partidosDeEquipo(equipoId: string): Partido[] {
  return fixture
    .filter((partido) => partido.local === equipoId || partido.visitante === equipoId)
    .sort((a, b) => a.fecha - b.fecha)
}

app.post('/partidos', (req, res) => {
  const body = (req.body ?? {}) as Partial<NuevoPartido>
  const error = validarPartido(body)
  if (error) {
    res.status(400).json({ error })
    return
  }
  const { fecha, local, visitante, golesLocal, golesVisitante } = body as NuevoPartido
  const partido = { id: siguienteId(), fecha, local, visitante, golesLocal, golesVisitante }
  fixture.push(partido)
  res.status(201).json(partido)
})

app.get('/equipos/:id/partidos', (req, res) => {
  if (!existeEquipo(req.params.id)) {
    res.status(404).json({ error: 'Equipo inexistente' })
    return
  }
  res.json(partidosDeEquipo(req.params.id))
})
