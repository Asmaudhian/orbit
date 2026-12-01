import { expect, test } from 'bun:test'

test('mobile task header keeps search in its row without pushing action buttons off screen', async () => {
  const [page, search, css] = await Promise.all([
    Bun.file(new URL('./pages/TasksPage.tsx', import.meta.url)).text(),
    Bun.file(new URL('./components/TaskSearchBox.tsx', import.meta.url)).text(),
    Bun.file(new URL('../../index.css', import.meta.url)).text(),
  ])
  // the header itself wraps on mobile
  expect(page).toContain('max-[899px]:flex-wrap')
  // the open search shrinks with the row, and takes the place of the title before it
  expect(search).toContain('max-[899px]:min-w-0 max-[899px]:flex-1')
  expect(css).toContain(':has(~ [data-search-open])')
})

test('task detail shows back arrow on mobile and close X on desktop', async () => {
  const detail = await Bun.file(new URL('./components/TaskDetail.tsx', import.meta.url)).text()
  expect(detail).toContain('min-[900px]:hidden" onClick={onClose} aria-label="Back to tasks"')
  expect(detail).toContain('max-[899px]:hidden" onClick={onClose} aria-label="Close task"')
})
