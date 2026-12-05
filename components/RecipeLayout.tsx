'use client'

import { Suspense, useEffect, useState, type ReactNode } from 'react'
import { ViewControls } from '@/components/ViewControls'

const COLUMNS_KEY = 'larder:columns'

export type Columns = 'one' | 'two'

/**
 * Holds the controls and the body of the recipe.
 *
 * In two columns, the ingredients and the method share the first row of
 * the grid. A grid row is as tall as its tallest item, so the two cards
 * always have the same height. Notes and the cook log go below the method.
 * The page itself renders on the server, so this small client shell owns the
 * one piece of state the page needs: how many columns to use.
 */
export function RecipeLayout({
  ingredients,
  method,
  after,
}: {
  ingredients: ReactNode
  method: ReactNode
  after: ReactNode
}) {
  const [columns, setColumns] = useState<Columns>('two')

  useEffect(() => {
    try {
      if (localStorage.getItem(COLUMNS_KEY) === 'one') setColumns('one')
    } catch { /* storage is not available */ }
  }, [])

  function choose(next: Columns) {
    setColumns(next)
    try { localStorage.setItem(COLUMNS_KEY, next) } catch { /* storage is not available */ }
  }

  return (
    <>
      <div className="card no-print my-8 px-4 py-3">
        <Suspense fallback={null}>
          <ViewControls columns={columns} onColumns={choose} />
        </Suspense>
      </div>

      <div
        data-columns={columns}
        className={
          columns === 'two'
            ? 'print-single-column grid gap-10 lg:grid-cols-[19rem_1fr] lg:gap-x-10'
            : 'flex flex-col gap-10'
        }
      >
        {ingredients}
        {method}
        <div className="lg:col-start-2">{after}</div>
      </div>
    </>
  )
}
