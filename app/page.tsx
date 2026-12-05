import Link from 'next/link'
import { listRecipes } from '@/lib/storage/index'
import { RecipeIndex } from '@/components/RecipeIndex'
import { ThemeToggle } from '@/components/ThemeToggle'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const { recipes } = await listRecipes()
  return (
    <main className="mx-auto max-w-5xl p-6 sm:p-8">
      <header className="mb-8 flex items-center justify-between">
        <h1 className="display text-5xl">Larder</h1>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/new"
            className="btn btn-primary"
          >
            New recipe
          </Link>
        </div>
      </header>
      <RecipeIndex recipes={recipes} />
    </main>
  )
}
