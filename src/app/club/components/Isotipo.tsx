/** Los dos globos del manual (19-11-2026) dibujados en JSX para poder animar los tres puntos del «escribiendo…».
 *  El globo de atrás toma `currentColor`; el de adelante es siempre naranja. */
export function Isotipo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 115.79 100" role="img" aria-label="Dos globos de charla que se pisan">
      <g transform="translate(-7.89 -18.42) scale(1.3158)">
        <defs>
          <mask id="club-iso-p" maskUnits="userSpaceOnUse" x="-20" y="-20" width="140" height="140">
            <rect x="-20" y="-20" width="140" height="140" fill="#fff" />
            <g fill="#000">
              <circle cx="54" cy="59" r="3.4" />
              <circle cx="64" cy="59" r="3.4" />
              <circle cx="74" cy="59" r="3.4" />
            </g>
          </mask>
        </defs>
        <g fill="currentColor">
          <rect x="6" y="14" width="56" height="38" rx="12" />
          <polygon points="16,50 28,50 14,64" />
        </g>
        <g fill="#FF6B2C" mask="url(#club-iso-p)">
          <rect x="38" y="40" width="56" height="38" rx="12" />
          <polygon points="84,76 72,76 86,90" />
        </g>
      </g>
    </svg>
  )
}
