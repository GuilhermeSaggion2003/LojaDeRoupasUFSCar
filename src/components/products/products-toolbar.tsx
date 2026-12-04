import { Search, X } from 'lucide-react'
import { CATEGORIES, type Category } from '../../lib/products'
import { fieldInputClass } from '../common/field'
import { cn } from '../../lib/utils'

export type CategoryFilter = Category | 'all'

const CATEGORY_ITEMS: { value: CategoryFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  ...CATEGORIES.map((c) => ({ value: c, label: c })),
]

type Props = {
  query: string
  onQueryChange: (value: string) => void
  category: CategoryFilter
  onCategoryChange: (value: CategoryFilter) => void
}

export function ProductsToolbar({ query, onQueryChange, category, onCategoryChange }: Props) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative w-full lg:max-w-sm">
        <label htmlFor="product-search" className="sr-only">
          Buscar produtos
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          id="product-search"
          type="search"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Buscar por nome, cor ou tamanho…"
          className={cn(fieldInputClass, 'pr-11 pl-10 [&::-webkit-search-cancel-button]:hidden')}
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Limpar busca"
            className="absolute top-1/2 right-1 flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Rádios nativos: setas do teclado já trocam a categoria. */}
      <fieldset className="-mx-4 min-w-0 px-4 md:mx-0 md:px-0">
        <legend className="sr-only">Filtrar por categoria</legend>
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:pb-0">
          {CATEGORY_ITEMS.map((item) => (
            <label key={item.value} className="shrink-0">
              <input
                type="radio"
                name="product-category-filter"
                value={item.value}
                checked={category === item.value}
                onChange={() => onCategoryChange(item.value)}
                className="peer sr-only"
              />
              <span className="flex h-10 cursor-pointer items-center rounded-full border border-border bg-card px-4 text-sm font-medium text-muted-foreground transition-colors peer-checked:border-tinta peer-checked:bg-tinta peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring hover:text-foreground">
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  )
}
