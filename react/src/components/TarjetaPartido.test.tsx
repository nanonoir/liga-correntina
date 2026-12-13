import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Equipo, Partido } from '../types'
import { TarjetaPartido } from './TarjetaPartido'

const EQUIPOS: Equipo[] = [
  { id: 'camba-cua', nombre: 'Camba Cuá FC' },
  { id: 'river', nombre: 'River Plate' },
  { id: 'alvear', nombre: 'Alvear' },
]
const BASE: Partido = { id: 1, fecha: 1, local: 'camba-cua', visitante: 'alvear', golesLocal: 2, golesVisitante: 1 }

describe('TarjetaPartido', () => {
  it('CA-1 muestra fecha, nombres y goles', () => {
    render(<TarjetaPartido partido={BASE} equipos={EQUIPOS} />)

    expect(screen.getByText('Fecha 1')).toBeInTheDocument()
    expect(screen.getByText('Camba Cuá FC')).toBeInTheDocument()
    expect(screen.getByText('Alvear')).toBeInTheDocument()
    expect(screen.getByText('2 : 1')).toBeInTheDocument()
  })

  it('CA-1 muestra el 0 como gol y no como partido sin jugar', () => {
    render(<TarjetaPartido partido={{ ...BASE, golesLocal: 0 }} equipos={EQUIPOS} />)

    expect(screen.getByText('0 : 1')).toBeInTheDocument()
    expect(screen.queryByText('- : -')).not.toBeInTheDocument()
  })

  it('CA-1 muestra el id si el equipo no tiene nombre', () => {
    render(<TarjetaPartido partido={{ ...BASE, local: 'desconocido' }} equipos={EQUIPOS} />)

    expect(screen.getByText('desconocido')).toBeInTheDocument()
  })

  it('CA-2 destaca al ganador en negrita con la etiqueta Ganador', () => {
    render(<TarjetaPartido partido={BASE} equipos={EQUIPOS} />)

    expect(screen.getByText('Camba Cuá FC').tagName).toBe('STRONG')
    expect(screen.getByText('Alvear').tagName).not.toBe('STRONG')
    expect(screen.getByText('Ganador')).toBeInTheDocument()
  })

  it('CA-3 en un empate no destaca a nadie y muestra Empate', () => {
    render(<TarjetaPartido partido={{ ...BASE, golesVisitante: 2 }} equipos={EQUIPOS} />)

    expect(screen.getByText('Empate')).toBeInTheDocument()
    expect(screen.queryByText('Ganador')).not.toBeInTheDocument()
    expect(screen.getByText('Camba Cuá FC').tagName).not.toBe('STRONG')
  })

  it('CA-4 un partido sin jugar muestra "- : -" sin ganador ni empate', () => {
    render(<TarjetaPartido partido={{ ...BASE, golesLocal: null, golesVisitante: null }} equipos={EQUIPOS} />)

    expect(screen.getByText('- : -')).toBeInTheDocument()
    expect(screen.queryByText('Ganador')).not.toBeInTheDocument()
    expect(screen.queryByText('Empate')).not.toBeInTheDocument()
  })
})
