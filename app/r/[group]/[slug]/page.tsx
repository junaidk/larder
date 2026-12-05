import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isSafeName, readRecipe } from '@/lib/storage/index'
import { cookLog, ingredientGroups, methodText, notesText } from '@/lib/recipe/access'
import { displayIngredient, displayIngredientParts } from '@/lib/view/display'
import { convertMethodText } from '@/lib/units/convert'
import { splitMethodText } from '@/lib/view/method'
import { readViewParams } from '@/lib/view/params'
import { DeleteRecipe } from '@/components/DeleteRecipe'
import { RecipeLayout } from '@/components/RecipeLayout'
import { CookLogForm } from '@/components/CookLogForm'
import { LogEntry } from '@/components/LogEntry'
import { IngredientList } from '@/components/IngredientList'
import { MethodSteps } from '@/components/MethodSteps'
import { Markdown } from '@/components/Markdown'
import { sourceLink } from '@/lib/view/source'

export const dynamic = 'force-dynamic'

type Props = {
  params: Promise<{ group: string; slug: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function RecipePage({ params, searchParams }: Props) {
  const { group, slug } = await params
  if (!isSafeName(group) || !isSafeName(slug)) notFound()
  const ref = { group, slug }
  const recipe = await readRecipe(ref)
  if (!recipe) notFound()

  const view = readViewParams(await searchParams, recipe.frontmatter.serves)
  const fm = recipe.frontmatter
  const log = cookLog(recipe)
  const notes = notesText(recipe)
  const lead = recipe.blocks.find((b) => b.kind === 'text')

  // The parts are built here, on the server, so the tickable lists stay
  // small client components holding plain strings.
  const groups = ingredientGroups(recipe).map((g) => ({
    name: g.name,
    ingredients: g.ingredients.map((i) => ({
      ...displayIngredientParts(i, view),
      line: displayIngredient(i, view),
    })),
  }))

  const method = splitMethodText(convertMethodText(methodText(recipe), view.system))

  // Everything after the "# Title" line, which the heading already shows.
  const description = lead && lead.kind === 'text'
    ? lead.lines.filter((l) => !l.startsWith('# ')).join('\n').trim()
    : ''

  return (
    <main className="mx-auto max-w-5xl p-6 sm:p-8">
      <nav className="no-print mb-8 flex items-center justify-between font-sans text-sm">
        <Link href="/" className="btn btn-sm">← All recipes</Link>
        <span className="flex items-center gap-3">
          <Link href={`/r/${group}/${slug}/edit`} className="btn btn-sm">Edit</Link>
          <DeleteRecipe recipe={{ group, slug }} />
        </span>
      </nav>

      <header className="max-w-2xl">
        <h1 className="display text-4xl text-ink sm:text-5xl">
          {fm.title || slug}
        </h1>

        {description && (
          <div className="mt-4 text-lg text-ink-soft">
            <Markdown>{description}</Markdown>
          </div>
        )}

        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-1 font-sans text-sm text-ink-muted">
          {fm.serves !== null && <div><dt className="inline">Serves </dt><dd className="inline text-ink-soft">{fm.serves}</dd></div>}
          {fm.prep_time && <div><dt className="inline">Prep </dt><dd className="inline text-ink-soft">{fm.prep_time}</dd></div>}
          {fm.cook_time && <div><dt className="inline">Cook </dt><dd className="inline text-ink-soft">{fm.cook_time}</dd></div>}
          {fm.source && (
            <div>
              <dt className="inline">Source </dt>
              <dd className="inline text-ink-soft">
                {sourceLink(fm.source) ? (
                  <a
                    href={sourceLink(fm.source)!}
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                  >
                    {fm.source}
                  </a>
                ) : (
                  fm.source
                )}
              </dd>
            </div>
          )}
        </dl>
      </header>

      <RecipeLayout
        ingredients={
          <section className="recipe-ingredients card min-w-0 p-5">
            <div className="recipe-ingredients-list">
              <h2 className="label mb-4">
                Ingredients
              </h2>
              <IngredientList groups={groups} />
            </div>
          </section>
        }
        method={
          <section className="card min-w-0 p-5">
            <h2 className="label mb-4">
              Method
            </h2>
            <MethodSteps lead={<Markdown>{method.lead.join('\n')}</Markdown>} items={method.items} />
          </section>
        }
        after={
          <div className="min-w-0">
            {notes && (
              <section>
                <h2 className="label mb-4">
                  Notes
                </h2>
                <Markdown>{notes}</Markdown>
              </section>
            )}

            <section className={`no-print ${notes ? 'mt-12' : ''}`}>
              <CookLogForm recipe={ref} />
              {log.length === 0 && <p className="mt-3 font-sans text-sm text-ink-muted">No entry yet.</p>}
              <ol className="mt-4 space-y-4">
                {log.map((entry, i) => (
                  <li key={`${entry.date}-${i}`} className="card p-4">
                    <LogEntry
                      recipe={ref}
                      index={i}
                      entry={{ date: entry.date, rating: entry.rating, note: entry.note }}
                    >
                      {entry.note ? <Markdown>{entry.note}</Markdown> : null}
                    </LogEntry>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        }
      />
    </main>
  )
}
