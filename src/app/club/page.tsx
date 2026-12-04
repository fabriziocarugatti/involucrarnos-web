import type { Metadata } from 'next'
import { Cartelera } from './components/Cartelera'
import { Isotipo } from './components/Isotipo'
import { MiClub } from './components/MiClub'
import { SesionClub } from './components/Sesion'

export const metadata: Metadata = {
  title: 'Club de las Ideas · Acá se viene a charlar',
  description:
    'Un lugar en Barrio Sur para juntarnos a pensar Tucumán: tecnología, políticas públicas y educación. Un espacio de Involucrados.',
  openGraph: {
    title: 'Club de las Ideas',
    description: 'Acá se viene a charlar. Inauguración: jueves 10 de diciembre, entrada libre.',
    locale: 'es_AR',
    type: 'website',
  },
}

// Hora y dirección de la inauguración: van como hueco punteado hasta que estén (igual que en las piezas gráficas).
const INAUG = { dia: 'Jueves 10 de diciembre', hora: null as string | null, lugar: null as string | null }

const EJES = [
  {
    t: 'Tecnología',
    d: 'Con la inteligencia artificial adentro: qué cambia en el trabajo, en la escuela y en el Estado, y cómo usarla sin que piense por vos.',
  },
  {
    t: 'Políticas públicas',
    d: 'Cómo se decide en Tucumán, con qué datos y quién paga. Del diagnóstico a la evaluación, con casos de acá.',
  },
  { t: 'Educación', d: 'Escuelas, centros de estudiantes y docentes. Primero escuchar cómo están; después proponer.' },
]

const REGLAS = [
  'Nadie te pide el carnet.',
  'En la ronda hay una silla libre.',
  'El único requisito es preguntar.',
  'Traé una idea, llevate tres.',
]

const Punto = () => <b className="p">.</b>

function Dato({ valor, hueco }: { valor: string | null; hueco: string }) {
  return valor ? <span className="chip">{valor}</span> : <span className="chip hueco">{hueco} a confirmar</span>
}

export default function ClubPage() {
  return (
    <SesionClub>
      <header className="w top">
        <a href="/club" aria-label="Club de las Ideas, inicio">
          <img src="/club/logo-color.svg" alt="Club de las Ideas" width={147} height={40} />
        </a>
        <nav aria-label="Secciones">
          <a href="#inauguracion">Inauguración</a>
          <a href="#cartelera">Cartelera</a>
          <a href="#casa">Reglas de la casa</a>
          <a className="entrar" href="#mi-club">
            Mi club
          </a>
        </nav>
      </header>

      <main>
        <div className="w hero">
          <div>
            <div className="mono lugar">Barrio Sur · San Miguel de Tucumán</div>
            <h1>
              Acá se viene a charlar
              <Punto />
            </h1>
            <p className="bajada">
              Un lugar para juntarnos a pensar Tucumán: tecnología, políticas públicas y educación. Entrás sin carnet y con
              la pregunta que tengas.
            </p>
            <div className="acciones">
              <a className="btn lleno" href="#cartelera">
                Anotarme a algo
              </a>
              <a className="btn" href="#inauguracion">
                La inauguración
              </a>
            </div>
          </div>
          <Isotipo className="iso" />
        </div>

        <section className="banda" id="inauguracion">
          <div className="w inaug">
            <div>
              <div className="mono k">Inauguración · entrada libre</div>
              <h2 className="dia">
                {INAUG.dia}
                <Punto />
              </h2>
            </div>
            <div>
              <p>Abrimos la puerta, armamos la primera ronda y te contamos todo lo que se viene. Traé a alguien.</p>
              <div className="chips">
                <Dato valor={INAUG.hora} hueco="hora" />
                <Dato valor={INAUG.lugar} hueco="dirección" />
              </div>
              <a className="btn lleno" href="#cartelera">
                Avisanos que venís
              </a>
            </div>
          </div>
        </section>

        <section className="w idea">
          <h2>
            Dos globos que se pisan
            <Punto />
          </h2>
          <div>
            <p>
              <strong>Es un club de charla.</strong> Dos personas que piensan distinto, metidas en la misma conversación:
              eso dibuja el logo, y eso es lo que pasa adentro.
            </p>
            <p>
              Los tres puntos son el «está escribiendo…» del celular. Acá siempre hay lugar para la idea que todavía no está
              terminada.
            </p>
            <p>Todo lo que se hace en el club, la charla, el taller o el curso, termina en una conversación.</p>
          </div>
        </section>

        <section className="w ejes" aria-labelledby="ejes-t">
          <h2 id="ejes-t">
            De qué se charla
            <Punto />
          </h2>
          <ul>
            {EJES.map((e) => (
              <li key={e.t}>
                <h3>
                  {e.t}
                  <Punto />
                </h3>
                <p>{e.d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="w cartelera" id="cartelera" aria-labelledby="cart-t">
          <div className="cab">
            <h2 id="cart-t">
              Lo que viene
              <Punto />
            </h2>
            <span className="mono">Todo gratis · fechas a confirmar</span>
          </div>
          <Cartelera />
        </section>

        <section className="banda" id="casa">
          <div className="w casa">
            <div>
              <h2>
                Reglas de la casa
                <Punto />
              </h2>
              <p className="sub">Club de barrio, no club social.</p>
            </div>
            <ul className="reglas">
              {REGLAS.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="w mi" id="mi-club" aria-labelledby="mi-t">
          <div>
            <h2 id="mi-t">
              Mi club
              <Punto />
            </h2>
            <p className="sub" style={{ color: 'var(--suave)' }}>
              Hacerte socio es gratis y lleva un minuto. Con tu carnet te anotás a cualquier actividad y ves a qué te anotaste.
            </p>
          </div>
          <MiClub />
        </section>
      </main>

      <footer>
        <div className="w">
          <div>
            <img src="/club/logo-color.svg" alt="Club de las Ideas" width={169} height={46} />
            <div className="mono firma">un espacio de Involucrados</div>
          </div>
          <p className="sala">Sala abierta de lunes a viernes por la mañana.</p>
        </div>
      </footer>
    </SesionClub>
  )
}
