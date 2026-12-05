'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { addLogEntryAction } from '@/app/actions'
import { CookLogEntryForm } from '@/components/CookLogEntryForm'
import type { RecipeRef } from '@/lib/recipe/types'

export function CookLogForm({ recipe }: { recipe: RecipeRef }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)

  const header = (
    <div className="flex items-center justify-between">
      <h2 className="display text-2xl">Cook log</h2>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn btn-primary"
        >
          I cooked this
        </button>
      )}
    </div>
  )

  if (!open) return header

  return (
    <>
      {header}
      <CookLogEntryForm
        label="Add a cook log entry"
        onSave={async (values) => {
          const result = await addLogEntryAction(recipe, values)
          if (!result.ok) return result.error
          setOpen(false)
          router.refresh()
          return null
        }}
        onCancel={() => setOpen(false)}
      />
    </>
  )
}
