/**
 * On a phone, iOS 26+ shades the status bar and the top of the page unless a fixed box is at the top: WebKit then fills
 * the status bar with its color, here the top bar's. `bg-clip-text` with no text paints nothing.
 */
export function StatusBarTint() {
  return <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-30 hidden h-3 bg-card bg-clip-text max-[899px]:block" />
}
