import { useMemo, useState } from 'react'
import { Loader2, Plus } from 'lucide-react'
import { Button } from '../ui/button'
import { EmptyState } from '../common/empty-state'
import { LoadingState } from '../common/loading-state'
import { Notice, type NoticeTone } from '../common/notice'
import { PageHeader } from '../common/page-header'
import { filterProducts, type Product, type ProductInput } from '../../lib/products'
import {
  createProduct,
  deleteProduct,
  describeFirestoreError,
  seedSampleProducts,
  updateProduct,
} from '../../lib/products-db'
import { useProducts } from '../../hooks/use-products'
import { useSession } from '../../hooks/use-session'
import { ProductsToolbar, type CategoryFilter } from './products-toolbar'
import { ProductsTable } from './products-table'
import { ProductCards } from './product-cards'
import { DeleteProductDialog } from './delete-product-dialog'
import { ProductFormDialog } from './product-form-dialog'

type NoticeState = { tone: Exclude<NoticeTone, 'info'>; text: string }

function countLabel(n: number) {
  return `${n} ${n === 1 ? 'produto' : 'produtos'}`
}

export function ProductsView() {
  const { isGerente } = useSession()
  const { products, loading, error } = useProducts()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('all')
  // undefined = formulário fechado; null = novo produto; Product = edição
  const [editing, setEditing] = useState<Product | null | undefined>(undefined)
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null)
  const [notice, setNotice] = useState<NoticeState | null>(null)
  const [seeding, setSeeding] = useState(false)

  const filtered = useMemo(
    () => filterProducts(products, query, category),
    [products, query, category],
  )
  const isFiltering = query.trim() !== '' || category !== 'all'

  // Funcionário apenas consulta o catálogo (PGP, seção 2.1).
  const actions = isGerente
    ? { onEdit: (p: Product) => setEditing(p), onDelete: setPendingDelete }
    : undefined

  function clearFilters() {
    setQuery('')
    setCategory('all')
  }

  async function saveProduct(input: ProductInput) {
    if (editing) {
      await updateProduct(editing.id, input)
      setNotice({ tone: 'success', text: `Produto “${input.name}” atualizado.` })
    } else {
      await createProduct(input)
      setNotice({ tone: 'success', text: `Produto “${input.name}” cadastrado.` })
    }
    setEditing(undefined)
  }

  async function confirmDelete() {
    if (!pendingDelete) return
    const product = pendingDelete
    setPendingDelete(null)
    try {
      await deleteProduct(product.id)
      setNotice({ tone: 'success', text: `Produto “${product.name}” excluído.` })
    } catch (err) {
      console.error('Erro ao excluir produto:', err)
      setNotice({ tone: 'error', text: describeFirestoreError(err) })
    }
  }

  async function handleSeed() {
    setSeeding(true)
    try {
      await seedSampleProducts()
      setNotice({ tone: 'success', text: 'Catálogo de exemplo importado.' })
    } catch (err) {
      console.error('Erro ao importar catálogo:', err)
      setNotice({ tone: 'error', text: describeFirestoreError(err) })
    } finally {
      setSeeding(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Produtos"
        description={loading ? 'Carregando catálogo…' : `${countLabel(products.length)} no catálogo`}
        action={
          isGerente && (
            <Button
              size="lg"
              onClick={() => {
                setNotice(null)
                setEditing(null)
              }}
            >
              <Plus className="size-4" aria-hidden="true" />
              Novo produto
            </Button>
          )
        }
      />

      {notice && <Notice tone={notice.tone}>{notice.text}</Notice>}

      {loading ? (
        <LoadingState label="Carregando produtos…" />
      ) : error ? (
        <EmptyState
          tone="error"
          title="Não foi possível carregar os produtos"
          description={error}
        />
      ) : products.length === 0 ? (
        <EmptyState
          title="Nenhum produto no catálogo"
          description={
            isGerente
              ? 'Cadastre o primeiro produto ou importe o catálogo de exemplo para começar.'
              : 'Os produtos aparecem aqui assim que o gerente cadastrar o catálogo.'
          }
          action={
            isGerente && (
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => setEditing(null)}>
                  <Plus className="size-4" aria-hidden="true" />
                  Novo produto
                </Button>
                <Button variant="outline" disabled={seeding} onClick={handleSeed}>
                  {seeding && (
                    <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
                  )}
                  {seeding ? 'Importando…' : 'Importar catálogo de exemplo'}
                </Button>
              </div>
            )
          }
        />
      ) : (
        <section aria-label="Catálogo" className="flex flex-col gap-4">
          <ProductsToolbar
            query={query}
            onQueryChange={setQuery}
            category={category}
            onCategoryChange={setCategory}
          />

          <p aria-live="polite" className={isFiltering ? 'text-sm text-muted-foreground' : 'sr-only'}>
            {isFiltering && `${countLabel(filtered.length)} de ${products.length}`}
          </p>

          {filtered.length === 0 ? (
            <EmptyState
              title="Nenhum produto encontrado"
              description="Nenhum produto combina com a busca e a categoria escolhidas."
              action={
                <Button variant="outline" onClick={clearFilters}>
                  Limpar filtros
                </Button>
              }
            />
          ) : (
            <>
              <ProductsTable products={filtered} actions={actions} />
              <ProductCards products={filtered} actions={actions} />
            </>
          )}
        </section>
      )}

      {editing !== undefined && (
        <ProductFormDialog
          key={editing?.id ?? 'novo'}
          product={editing}
          products={products}
          onClose={() => setEditing(undefined)}
          onSubmit={saveProduct}
        />
      )}

      <DeleteProductDialog
        product={pendingDelete}
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
