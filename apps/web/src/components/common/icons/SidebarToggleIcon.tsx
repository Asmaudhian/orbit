import type { SVGProps } from 'react'

/**
 * The phone top bar's drawer button, as in Coolify: a rounded panel with a short bar on its right side. The mobile app
 * draws the same paths (`sidebarToggle` in apps/mobile/scripts/generate-icons.ts).
 */
export function SidebarToggleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 9v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
