'use client'

import { useEffect, useId, useRef, useState } from 'react'

export interface SelectOption {
  value: string
  label: string
}

/**
 * A dropdown drawn by the app. The browser draws the open list of a native
 * select itself, and Safari and Firefox do not let a stylesheet change it.
 *
 * It follows the ARIA select-only combobox pattern: a button that opens a
 * listbox. The arrow keys move, Enter or Space chooses, Escape closes, and
 * a letter jumps to the next option that starts with it.
 */
export function Select({
  value,
  options,
  onChange,
  label,
  labelledBy,
  id,
  active = false,
  className = '',
}: {
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  /** An accessible name, when there is no visible label to point at. */
  label?: string
  /** The id of a visible label. */
  labelledBy?: string
  id?: string
  /** Show the control as a filter in use. */
  active?: boolean
  className?: string
}) {
  const own = useId()
  const buttonId = id ?? `${own}-button`
  const listId = `${own}-list`
  const [open, setOpen] = useState(false)
  const [cursor, setCursor] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLUListElement>(null)

  const chosen = Math.max(0, options.findIndex((o) => o.value === value))

  // A click anywhere else closes the list.
  useEffect(() => {
    if (!open) return
    function away(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [open])

  // Keep the option under the cursor in view in a long list.
  useEffect(() => {
    if (!open) return
    list.current?.children[cursor]?.scrollIntoView({ block: 'nearest' })
  }, [open, cursor])

  function show() {
    setCursor(chosen)
    setOpen(true)
  }

  function choose(index: number) {
    const option = options[index]
    if (option && option.value !== value) onChange(option.value)
    setOpen(false)
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const last = options.length - 1
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        if (!open) show()
        else setCursor((c) => Math.min(last, c + 1))
        return
      case 'ArrowUp':
        event.preventDefault()
        if (!open) show()
        else setCursor((c) => Math.max(0, c - 1))
        return
      case 'Home':
        if (open) { event.preventDefault(); setCursor(0) }
        return
      case 'End':
        if (open) { event.preventDefault(); setCursor(last) }
        return
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (open) choose(cursor)
        else show()
        return
      case 'Escape':
        if (open) { event.preventDefault(); setOpen(false) }
        return
      case 'Tab':
        if (open) choose(cursor)
        return
    }
    if (event.key.length === 1 && /\S/.test(event.key)) {
      const letter = event.key.toLowerCase()
      const start = open ? cursor : chosen
      for (let step = 1; step <= options.length; step++) {
        const index = (start + step) % options.length
        if (options[index].label.toLowerCase().startsWith(letter)) {
          if (open) setCursor(index)
          else choose(index)
          return
        }
      }
    }
  }

  return (
    <div ref={root} className={`relative ${className}`}>
      <button
        id={buttonId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-${cursor}` : undefined}
        aria-label={label}
        aria-labelledby={labelledBy}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        className={`select-button ${active ? 'is-active' : ''}`}
      >
        <span className="truncate">{options[chosen]?.label ?? ''}</span>
      </button>

      {open && (
        <ul
          ref={list}
          id={listId}
          role="listbox"
          aria-label={label}
          aria-labelledby={labelledBy}
          className="select-list"
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === chosen}
              data-cursor={index === cursor || undefined}
              // Keep the focus on the button, so the keys still work.
              onPointerDown={(event) => event.preventDefault()}
              onPointerEnter={() => setCursor(index)}
              onClick={() => choose(index)}
              className="select-option"
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
