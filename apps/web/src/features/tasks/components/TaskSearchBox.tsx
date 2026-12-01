import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { CloseCircle, Search4 as Search } from 'reicon-react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'

/**
 * Quick search: local to the page, never saved into a view (a saved text filter is `text contains`).
 * On a phone it is a magnifier among the header's buttons. A tap opens the field in place of what comes before it in
 * the header (the title: index.css hides it while `data-search-open`), and the field closes when it is empty and
 * loses focus. Its ✕ clears it and closes it.
 */
export function TaskSearchBox({ value, onChange, label = 'Search tasks' }: { value: string; onChange: (value: string) => void; label?: string }) {
  const [open, setOpen] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const shown = open || value !== ''
  const close = () => {
    onChange('')
    setOpen(false)
  }
  return (
    <>
      {shown ? null : (
        <Button
          type="button"
          variant="ghost"
          aria-label={label}
          className="hidden w-8 px-0 max-[899px]:inline-flex"
          // synchronously, so the focus (and the iOS keyboard) comes with the tap
          onClick={() => {
            flushSync(() => setOpen(true))
            input.current?.focus()
          }}
        >
          <Search className="size-4" />
        </Button>
      )}
      {/* content-sized on a desktop (InputGroup carries w-full, see lessons); on a phone a filled field that opens
          from the magnifier, as tall as the header's buttons */}
      <InputGroup
        data-search-open={shown || undefined}
        className={cn(
          'w-auto min-w-45 max-[899px]:min-w-0 max-[899px]:flex-1 max-[899px]:animate-search-open max-[899px]:border-transparent max-[899px]:bg-muted max-[899px]:dark:bg-muted',
          !shown && 'max-[899px]:hidden',
        )}
      >
        <InputGroupAddon align="inline-start">
          <Search className="size-3.5" aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          ref={input}
          type="search"
          aria-label={label}
          placeholder={label}
          value={value}
          // 14px like the header's buttons, not the 16px of phone fields (index.css): `maximum-scale=1` stops the iOS zoom
          data-keep-font-size=""
          className="max-[899px]:text-sm max-[899px]:[&::-webkit-search-cancel-button]:hidden max-[899px]:[&::-webkit-search-cancel-button]:appearance-none"
          onChange={(event) => onChange(event.target.value)}
          onBlur={() => {
            if (value === '') setOpen(false)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && value === '') event.currentTarget.blur()
          }}
        />
        <InputGroupAddon align="inline-end" className="hidden max-[899px]:flex">
          {/* the icon stays where it was, its tap area takes 44px (Apple's minimum) */}
          <button type="button" aria-label="Close search" className="relative -mr-1 flex size-8 items-center justify-center rounded-full text-muted-foreground after:absolute after:-inset-1.5" onClick={close}>
            <CloseCircle className="size-4.5" />
          </button>
        </InputGroupAddon>
      </InputGroup>
    </>
  )
}
