import { expect, test } from 'bun:test'
import { render } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { TaskSearchBox } from './TaskSearchBox'

function View({ initial = '' }: { initial?: string }) {
  const [value, setValue] = useState(initial)
  return <TaskSearchBox value={value} onChange={setValue} />
}

test('task search is accessible, keeps its content width, and reports changes', async () => {
  const view = render(<View />)
  const box = view.getByRole('searchbox', { name: 'Search tasks' })
  await userEvent.type(box, 'release')
  expect((box as HTMLInputElement).value).toBe('release')
  const group = box.closest('[data-slot="input-group"]')
  expect(group?.classList.contains('w-auto')).toBe(true)
  expect(group?.classList.contains('w-full')).toBe(false)
})

test('on a phone the magnifier opens the search, and its close button clears and closes it', async () => {
  const view = render(<View />)
  const group = () => view.getByRole('searchbox', { name: 'Search tasks' }).closest('[data-slot="input-group"]')!
  // closed: the field is hidden on a phone, the magnifier shows
  expect(group().hasAttribute('data-search-open')).toBe(false)
  expect(group().className).toContain('max-[899px]:hidden')
  await userEvent.click(view.getByRole('button', { name: 'Search tasks' }))
  expect(group().hasAttribute('data-search-open')).toBe(true)
  expect(document.activeElement).toBe(view.getByRole('searchbox', { name: 'Search tasks' }))
  // 14px as the header's buttons, not the 16px that index.css gives phone fields
  expect(view.getByRole('searchbox', { name: 'Search tasks' }).hasAttribute('data-keep-font-size')).toBe(true)
  expect(view.queryByRole('button', { name: 'Search tasks' })).toBeNull()

  await userEvent.type(view.getByRole('searchbox', { name: 'Search tasks' }), 'billing')
  await userEvent.click(view.getByRole('button', { name: 'Close search' }))
  expect((view.getByRole('searchbox', { name: 'Search tasks' }) as HTMLInputElement).value).toBe('')
  expect(group().hasAttribute('data-search-open')).toBe(false)
  expect(view.getByRole('button', { name: 'Search tasks' })).toBeTruthy()
})

test('a search with text stays open, and an empty one closes when it loses focus', async () => {
  const view = render(<View initial="launch" />)
  const group = () => view.getByRole('searchbox', { name: 'Search tasks' }).closest('[data-slot="input-group"]')!
  expect(group().hasAttribute('data-search-open')).toBe(true)
  await userEvent.clear(view.getByRole('searchbox', { name: 'Search tasks' }))
  await userEvent.tab()
  expect(group().hasAttribute('data-search-open')).toBe(false)
})
