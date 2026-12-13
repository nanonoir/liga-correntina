import type { Equipo, Partido } from '../types'

type Resultado = 'local' | 'visitante' | 'empate' | 'pendiente'

const SIN_JUGAR = '- : -'
const ETIQUETA_GANADOR = 'Ganador'
const ETIQUETA_EMPATE = 'Empate'
const ETIQUETA_FECHA = 'Fecha'
const SEPARADOR_GOLES = ' : '

function resolverResultado(partido: Partido): Resultado {
  const { golesLocal, golesVisitante } = partido
  if (golesLocal === null || golesVisitante === null) return 'pendiente'
  if (golesLocal === golesVisitante) return 'empate'
  return golesLocal > golesVisitante ? 'local' : 'visitante'
}

function nombreDe(equipos: Equipo[], id: string): string {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

function NombreEquipo({ nombre, esGanador }: { nombre: string; esGanador: boolean }) {
  if (!esGanador) return <span>{nombre}</span>
  return (
    <>
      <strong>{nombre}</strong> <small>{ETIQUETA_GANADOR}</small>
    </>
  )
}

export function TarjetaPartido({ partido, equipos }: { partido: Partido; equipos: Equipo[] }) {
  const resultado = resolverResultado(partido)
  const marcador = resultado === 'pendiente' ? SIN_JUGAR : `${partido.golesLocal}${SEPARADOR_GOLES}${partido.golesVisitante}`

  return (
    <article>
      <p>{ETIQUETA_FECHA} {partido.fecha}</p>
      <NombreEquipo nombre={nombreDe(equipos, partido.local)} esGanador={resultado === 'local'} />
      <p>{marcador}</p>
      <NombreEquipo nombre={nombreDe(equipos, partido.visitante)} esGanador={resultado === 'visitante'} />
      {resultado === 'empate' && <small>{ETIQUETA_EMPATE}</small>}
    </article>
  )
}
