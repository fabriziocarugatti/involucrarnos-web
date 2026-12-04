'use client'

import { useState } from 'react'
import { ACTIVIDADES } from '@/lib/club/actividades'
import { useSesion } from './Sesion'

function titulo(t: string) {
  return t.endsWith('?') ? (
    t
  ) : (
    <>
      {t}
      <b className="p">.</b>
    </>
  )
}

/**
 * La cartelera. Con cuenta, «Anotarme» anota con un clic. Sin cuenta, guarda la actividad como pendiente y lleva a
 * «Mi club»: al crear la cuenta o entrar, queda anotada sola.
 */
export function Cartelera() {
  const { email, inscripciones, anotar, pendiente, setPendiente } = useSesion()
  const [enviando, setEnviando] = useState<string | null>(null)
  const [errores, setErrores] = useState<Record<string, string>>({})
  const anotadas = new Set(inscripciones.map((i) => i.actividad))

  async function alHacerClic(slug: string) {
    if (!email) {
      setPendiente(slug)
      document.getElementById('mi-club')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    setEnviando(slug)
    const r = await anotar(slug)
    setEnviando(null)
    setErrores((prev) => ({ ...prev, [slug]: r.ok ? '' : r.error }))
  }

  return (
    <>
      {ACTIVIDADES.map((a) => {
        const yaAnotado = anotadas.has(a.slug)
        return (
          <div className="fila" key={a.slug}>
            <span className="mono">{a.tipo}</span>
            <h3>{titulo(a.titulo)}</h3>
            <p>
              {a.bajada}
              <span className="cuando">{a.fecha ?? 'Fecha a confirmar'}</span>
              {errores[a.slug] ? (
                <span className="msg error" role="alert">
                  {errores[a.slug]}
                </span>
              ) : null}
            </p>
            {yaAnotado ? (
              <span className="anotado">Ya estás anotado</span>
            ) : (
              <button
                type="button"
                className={`btn chico${pendiente === a.slug ? ' lleno' : ''}`}
                disabled={enviando === a.slug}
                onClick={() => void alHacerClic(a.slug)}
              >
                {enviando === a.slug ? 'Anotando…' : pendiente === a.slug ? 'Elegida' : 'Anotarme'}
              </button>
            )}
          </div>
        )
      })}
    </>
  )
}
