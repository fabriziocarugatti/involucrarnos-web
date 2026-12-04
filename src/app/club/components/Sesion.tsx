'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { clubSupabase, type Inscripcion, type Socio } from '@/lib/club/supabase'

export type DatosAlta = { nombre: string; email: string; clave: string; celular: string; barrio: string }
type Resultado = { ok: true } | { ok: false; error: string }

interface EstadoSesion {
  disponible: boolean
  cargando: boolean
  email: string | null
  socio: Socio | null
  inscripciones: Inscripcion[]
  /** Actividad que alguien quiso anotar sin cuenta: se anota sola al entrar. */
  pendiente: string | null
  setPendiente: (slug: string | null) => void
  crearCuenta: (d: DatosAlta) => Promise<Resultado>
  entrar: (email: string, clave: string) => Promise<Resultado>
  salir: () => Promise<void>
  anotar: (slug: string) => Promise<Resultado>
  darDeBaja: (id: string) => Promise<Resultado>
}

const Contexto = createContext<EstadoSesion | null>(null)

function traducir(msg: string): string {
  const m = msg.toLowerCase()
  if (m.includes('invalid login')) return 'Mail o contraseña incorrectos.'
  if (m.includes('already registered') || m.includes('already been registered')) return 'Ese mail ya tiene cuenta. Entrá con tu contraseña.'
  if (m.includes('password') && m.includes('6')) return 'La contraseña tiene que tener al menos 6 caracteres.'
  if (m.includes('rate limit') || m.includes('too many')) return 'Muchos intentos seguidos. Esperá unos minutos.'
  if (m.includes('email') && m.includes('invalid')) return 'Revisá el mail: parece que le falta algo.'
  if (m.includes('duplicate')) return 'Ya estabas anotado.'
  return 'Algo falló. Probá de nuevo en un rato.'
}

/** Una sola sesión para toda la página del Club: la usan la cartelera y «Mi club». */
export function SesionClub({ children }: { children: React.ReactNode }) {
  const sb = clubSupabase()
  const [cargando, setCargando] = useState(Boolean(sb))
  const [userId, setUserId] = useState<string | null>(null)
  const [email, setEmail] = useState<string | null>(null)
  const [socio, setSocio] = useState<Socio | null>(null)
  const [inscripciones, setInscripciones] = useState<Inscripcion[]>([])
  const [pendiente, setPendiente] = useState<string | null>(null)

  const cargarDatos = useCallback(
    async (uid: string) => {
      if (!sb) return
      const [s, i] = await Promise.all([
        sb.from('club_socios').select('id, nombre, celular, barrio').eq('id', uid).maybeSingle(),
        sb.from('club_inscripciones').select('id, actividad, status, created_at').order('created_at', { ascending: false }),
      ])
      setSocio((s.data as Socio | null) ?? null)
      setInscripciones((i.data as Inscripcion[] | null) ?? [])
    },
    [sb],
  )

  useEffect(() => {
    if (!sb) return
    let vivo = true
    void sb.auth.getSession().then(({ data }) => {
      if (!vivo) return
      const u = data.session?.user ?? null
      setUserId(u?.id ?? null)
      setEmail(u?.email ?? null)
      if (u) void cargarDatos(u.id).finally(() => vivo && setCargando(false))
      else setCargando(false)
    })
    const { data: sub } = sb.auth.onAuthStateChange((_evento, sesion) => {
      const u = sesion?.user ?? null
      setUserId(u?.id ?? null)
      setEmail(u?.email ?? null)
      if (!u) {
        setSocio(null)
        setInscripciones([])
      }
    })
    return () => {
      vivo = false
      sub.subscription.unsubscribe()
    }
  }, [sb, cargarDatos])

  const anotar = useCallback(
    async (slug: string): Promise<Resultado> => {
      if (!sb || !userId) return { ok: false, error: 'Entrá a tu club para anotarte.' }
      const { error } = await sb.from('club_inscripciones').insert({ socio_id: userId, actividad: slug })
      if (error && !error.message.toLowerCase().includes('duplicate')) return { ok: false, error: traducir(error.message) }
      await cargarDatos(userId)
      return { ok: true }
    },
    [sb, userId, cargarDatos],
  )

  const crearCuenta = useCallback(
    async (d: DatosAlta): Promise<Resultado> => {
      if (!sb) return { ok: false, error: 'El club todavía no está conectado.' }
      const { data, error } = await sb.auth.signUp({ email: d.email.trim().toLowerCase(), password: d.clave })
      if (error) return { ok: false, error: traducir(error.message) }
      const u = data.user
      if (!data.session || !u) return { ok: false, error: 'Revisá tu mail para confirmar la cuenta y después entrá.' }
      const { error: e2 } = await sb.from('club_socios').insert({
        id: u.id,
        nombre: d.nombre.trim(),
        celular: d.celular.trim() || null,
        barrio: d.barrio.trim() || null,
      })
      if (e2) return { ok: false, error: traducir(e2.message) }
      setUserId(u.id)
      setEmail(u.email ?? null)
      if (pendiente) {
        await sb.from('club_inscripciones').insert({ socio_id: u.id, actividad: pendiente })
        setPendiente(null)
      }
      await cargarDatos(u.id)
      return { ok: true }
    },
    [sb, pendiente, cargarDatos],
  )

  const entrar = useCallback(
    async (mail: string, clave: string): Promise<Resultado> => {
      if (!sb) return { ok: false, error: 'El club todavía no está conectado.' }
      const { data, error } = await sb.auth.signInWithPassword({ email: mail.trim().toLowerCase(), password: clave })
      if (error || !data.user) return { ok: false, error: traducir(error?.message ?? '') }
      setUserId(data.user.id)
      setEmail(data.user.email ?? null)
      if (pendiente) {
        await sb.from('club_inscripciones').insert({ socio_id: data.user.id, actividad: pendiente })
        setPendiente(null)
      }
      await cargarDatos(data.user.id)
      return { ok: true }
    },
    [sb, pendiente, cargarDatos],
  )

  const salir = useCallback(async () => {
    await sb?.auth.signOut()
  }, [sb])

  const darDeBaja = useCallback(
    async (id: string): Promise<Resultado> => {
      if (!sb || !userId) return { ok: false, error: 'Entrá a tu club primero.' }
      const { error } = await sb.from('club_inscripciones').delete().eq('id', id)
      if (error) return { ok: false, error: traducir(error.message) }
      await cargarDatos(userId)
      return { ok: true }
    },
    [sb, userId, cargarDatos],
  )

  return (
    <Contexto.Provider
      value={{
        disponible: Boolean(sb),
        cargando,
        email,
        socio,
        inscripciones,
        pendiente,
        setPendiente,
        crearCuenta,
        entrar,
        salir,
        anotar,
        darDeBaja,
      }}
    >
      {children}
    </Contexto.Provider>
  )
}

export function useSesion(): EstadoSesion {
  const v = useContext(Contexto)
  if (!v) throw new Error('useSesion fuera de <SesionClub>')
  return v
}
