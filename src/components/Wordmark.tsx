import type React from 'react';
import { Link } from 'react-router-dom';
import { HanzoLogo } from '@hanzo/logo';

/**
 * The site wordmark: canonical lowercase bold "hanzo" matching hanzo.ai and
 * hanzo.ai/pay top-left masthead (28px, 700 weight, -0.04em tracking), with a
 * subtle "agency" surface label beside it.
 */
export function Wordmark({
  to = '/',
  size = 28,
  showMark = false,
  onContextMenu,
}: {
  to?: string
  size?: number
  showMark?: boolean
  onContextMenu?: (e: React.MouseEvent) => void
}) {
  return (
    <Link
      to={to}
      aria-label="hanzo agency — home"
      data-slot="home"
      onContextMenu={onContextMenu}
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        gap: Math.round(size * 0.28),
        textDecoration: 'none',
        color: 'inherit',
        flexShrink: 0,
      }}
    >
      {showMark && (
        <HanzoLogo size={size} className="[&>svg]:w-full [&>svg]:h-full flex-shrink-0 self-center" />
      )}
      <span
        data-slot="wordmark"
        data-size={size}
        style={{
          display: 'inline-block',
          fontSize: size,
          fontWeight: 700,
          letterSpacing: '-0.04em',
          lineHeight: 1,
          transform: 'translateY(-0.08em)',
          whiteSpace: 'nowrap',
        }}
      >
        hanzo
      </span>
      <span
        style={{
          fontSize: Math.round(size * 0.56),
          fontWeight: 400,
          letterSpacing: '-0.01em',
          opacity: 0.62,
          lineHeight: 1,
          whiteSpace: 'nowrap',
        }}
      >
        agency
      </span>
    </Link>
  );
}
