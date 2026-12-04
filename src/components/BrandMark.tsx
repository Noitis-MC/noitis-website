type Theme = 'light' | 'dark'

type BrandMarkProps = {
  compact?: boolean
  theme?: Theme
}

/*
 * The Noitis eye: a square softened on two corners (trust, with an eye on the
 * future) and a coral pupil (nous, the idea). Drawn inline so it follows the
 * page theme through CSS: the shape uses currentColor, the pupil stays coral.
 */
export function NoitisMark({ className }: { className?: string }) {
  return (
    <svg className={['noitis-mark', className].filter(Boolean).join(' ')} viewBox="12 12 40 40" aria-hidden="true" focusable="false">
      <path d="M12 12h22a18 18 0 0 1 18 18v22H30a18 18 0 0 1-18-18z" fill="currentColor" />
      <rect x="25" y="25" width="14" height="14" rx="2" fill="#FF6B4A" />
    </svg>
  )
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  if (compact) {
    return (
      <span className="brand brand--header" role="img" aria-label="Noitis">
        <NoitisMark />
        <span className="brand__wordmark" aria-hidden="true">NOITIS</span>
      </span>
    )
  }

  return (
    <span className="brand" role="img" aria-label="Noitis">
      <NoitisMark className="brand__mark" />
      <span className="brand__copy" aria-hidden="true">
        <strong>NOITIS™</strong>
        <small>Intelligence, engineered.</small>
      </span>
    </span>
  )
}
