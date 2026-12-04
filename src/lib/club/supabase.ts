import { createClient, type SupabaseClient } from '@supabase/supabase-js'

/**
 * Cliente del proyecto Supabase propio del Club (no el de Involucrarnos). La URL y la clave pública (anon) son para el
 * navegador: toda la seguridad está en las políticas RLS de `supabase/club/2026-12-04-club-esquema.sql`.
 * Se pueden pisar con NEXT_PUBLIC_CLUB_SUPABASE_URL / NEXT_PUBLIC_CLUB_SUPABASE_ANON_KEY.
 */
// Proyecto `club-de-las-ideas` (ref qfapexrgxsphuhvfqdco, org Nerds, São Paulo). Clave publicable: va al navegador.
const URL = process.env.NEXT_PUBLIC_CLUB_SUPABASE_URL || 'https://qfapexrgxsphuhvfqdco.supabase.co'
const ANON = process.env.NEXT_PUBLIC_CLUB_SUPABASE_ANON_KEY || 'sb_publishable_YmZMlejbWuNtLckif9UEZQ_fn2pV1ZD'

let cliente: SupabaseClient | null = null

export function clubSupabase(): SupabaseClient | null {
  if (!URL || !ANON) return null
  if (!cliente) {
    cliente = createClient(URL, ANON, {
      auth: { persistSession: true, autoRefreshToken: true, storageKey: 'club-de-las-ideas-sesion' },
    })
  }
  return cliente
}

export type Socio = { id: string; nombre: string; celular: string | null; barrio: string | null }
export type Inscripcion = { id: string; actividad: string; status: string; created_at: string }
