/**
 * Cartelera del Club de las Ideas. Los temas salen de la reunión de equipo del 17-11-2026 y del programa del taller de
 * IA (2-12-2026). Fechas: todavía no hay; cuando estén, van en `fecha`.
 *
 * `slug` es lo que se guarda en `club_inscripciones.actividad` (proyecto Supabase del Club).
 */
export type Actividad = {
  slug: string
  tipo: string
  titulo: string
  bajada: string
  fecha: string | null
  inscripcion: boolean
}

export const ACTIVIDADES: readonly Actividad[] = [
  {
    slug: 'inauguracion',
    tipo: 'Inauguración · entrada libre',
    titulo: 'Abrimos el club',
    bajada: 'Abrimos la puerta, armamos la primera ronda y te contamos todo lo que se viene.',
    fecha: 'Jueves 10 de diciembre',
    inscripcion: true,
  },
  {
    slug: 'ia-estudiantes',
    tipo: 'Curso · dos encuentros de 90 min',
    titulo: 'IA para estudiantes',
    bajada:
      'NotebookLM, cómo pedirle cosas a la IA y cómo darte cuenta de un texto hecho con IA. Para secundario y universidad. Gratis.',
    fecha: null,
    inscripcion: true,
  },
  {
    slug: 'ceramica',
    tipo: 'Taller · sábados',
    titulo: 'Cerámica en el club',
    bajada: 'Un taller para venir con las manos y quedarse a charlar.',
    fecha: null,
    inscripcion: true,
  },
  {
    slug: 'democracia',
    tipo: 'Conversatorio',
    titulo: '¿Cómo se mide una democracia?',
    bajada: 'Un sistema de indicadores para mirar la democracia con datos.',
    fecha: null,
    inscripcion: true,
  },
  {
    slug: 'encuesta-escuelas',
    tipo: 'Encuesta · directores y docentes',
    titulo: '¿Cómo está tu escuela?',
    bajada: 'Un relevamiento para escuchar a las escuelas antes de proponer nada. Anotate y te la mandamos.',
    fecha: null,
    inscripcion: true,
  },
] as const

export function buscarActividad(slug: string): Actividad | undefined {
  return ACTIVIDADES.find((a) => a.slug === slug)
}
