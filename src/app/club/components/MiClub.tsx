'use client'

import { useState, type FormEvent } from 'react'
import { buscarActividad } from '@/lib/club/actividades'
import { useSesion } from './Sesion'

const ESTADOS: Record<string, string> = {
  pendiente: 'Anotado',
  confirmado: 'Confirmado',
  asistio: 'Fuiste',
  cancelado: 'Cancelado',
}

type Modo = 'alta' | 'entrar'

const texto = (f: FormData, k: string) => String(f.get(k) ?? '')

/** «Mi club»: crear la cuenta (es la inscripción al club) o entrar, ver el carnet y las actividades, darse de baja. */
export function MiClub() {
  const s = useSesion()
  const [modo, setModo] = useState<Modo>('alta')
  const [error, setError] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    setEnviando(true)
    setError(null)
    const r =
      modo === 'alta'
        ? await s.crearCuenta({
            nombre: texto(f, 'nombre'),
            email: texto(f, 'email'),
            clave: texto(f, 'clave'),
            celular: texto(f, 'celular'),
            barrio: texto(f, 'barrio'),
          })
        : await s.entrar(texto(f, 'email'), texto(f, 'clave'))
    setEnviando(false)
    if (!r.ok) setError(r.error)
  }

  const pendiente = s.pendiente ? buscarActividad(s.pendiente) : undefined

  return (
    <div className="carnet" aria-live="polite">
      <div className="c1">
        <span className="mono">Carnet de socio</span>
        <img src="/club/isotipo-negro.svg" alt="" width={36} height={31} />
      </div>

      {!s.disponible ? (
        <p className="socio">Muy pronto</p>
      ) : s.cargando ? (
        <p className="socio">Buscando tu carnet…</p>
      ) : s.email ? (
        <>
          <p className="socio">{s.socio?.nombre || s.email}</p>
          <dl>
            <dt>Mail</dt>
            <dd>{s.email}</dd>
            <dt>Cuota</dt>
            <dd>$0</dd>
            <dt>Vence</dt>
            <dd>Nunca</dd>
          </dl>
          {s.inscripciones.length > 0 ? (
            <ul aria-label="Tus actividades">
              {s.inscripciones.map((i) => (
                <li key={i.id}>
                  <span>{buscarActividad(i.actividad)?.titulo ?? i.actividad}</span>
                  <span className="baja">
                    <span className="mono">{ESTADOS[i.status] ?? i.status}</span>
                    <button type="button" className="quitar" onClick={() => void s.darDeBaja(i.id)} aria-label="Darme de baja">
                      Darme de baja
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="vacio">Todavía no te anotaste a nada. Mirá la cartelera.</p>
          )}
          <div className="acciones">
            <a className="btn chico" href="#cartelera">
              Ver la cartelera
            </a>
            <button type="button" className="btn chico" onClick={() => void s.salir()}>
              Salir
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="socio">{modo === 'alta' ? 'Hacete socio' : 'Entrá a tu club'}</p>
          {pendiente ? (
            <p className="msg">
              Te anotamos en <b>{pendiente.titulo}</b> apenas {modo === 'alta' ? 'crees la cuenta' : 'entres'}.
            </p>
          ) : null}
          <div className="pestanas" role="tablist" aria-label="Cuenta">
            <button type="button" role="tab" aria-selected={modo === 'alta'} onClick={() => setModo('alta')}>
              Soy nuevo
            </button>
            <button type="button" role="tab" aria-selected={modo === 'entrar'} onClick={() => setModo('entrar')}>
              Ya tengo cuenta
            </button>
          </div>
          <form onSubmit={enviar}>
            {modo === 'alta' ? (
              <label htmlFor="club-nombre">
                <span className="mono">Nombre y apellido</span>
                <input id="club-nombre" name="nombre" autoComplete="name" required minLength={2} maxLength={120} />
              </label>
            ) : null}
            <label htmlFor="club-email">
              <span className="mono">Mail</span>
              <input id="club-email" name="email" type="email" autoComplete="email" required maxLength={200} />
            </label>
            <label htmlFor="club-clave">
              <span className="mono">Contraseña</span>
              <input
                id="club-clave"
                name="clave"
                type="password"
                autoComplete={modo === 'alta' ? 'new-password' : 'current-password'}
                required
                minLength={6}
              />
            </label>
            {modo === 'alta' ? (
              <div className="dos">
                <label htmlFor="club-celular">
                  <span className="mono">Celular (opcional)</span>
                  <input id="club-celular" name="celular" type="tel" autoComplete="tel" maxLength={40} />
                </label>
                <label htmlFor="club-barrio">
                  <span className="mono">Barrio (opcional)</span>
                  <input id="club-barrio" name="barrio" autoComplete="address-level2" maxLength={80} />
                </label>
              </div>
            ) : null}
            <button className="btn oscuro" type="submit" disabled={enviando}>
              {enviando ? 'Un segundo…' : modo === 'alta' ? 'Crear mi carnet' : 'Entrar'}
            </button>
            {error ? (
              <p className="msg error" role="alert">
                {error}
              </p>
            ) : (
              <p className="msg">Es gratis. Usamos tus datos solo para avisarte de las actividades del club.</p>
            )}
          </form>
        </>
      )}
    </div>
  )
}
