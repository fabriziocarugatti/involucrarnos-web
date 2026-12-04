import { JetBrains_Mono, Poppins } from 'next/font/google'
import './club.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--club-poppins',
  display: 'swap',
})

const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['500'], variable: '--club-mono', display: 'swap' })

/** Minisitio con marca propia (la del Club, no la de Involucrarnos): sin Navbar ni Footer del sitio. */
export default function ClubLayout({ children }: { children: React.ReactNode }) {
  return <div className={`club ${poppins.variable} ${mono.variable}`}>{children}</div>
}
