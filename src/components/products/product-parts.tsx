import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '../ui/button'
import { StatusBadge } from '../common/status-badge'
import { LOW_STOCK_THRESHOLD, type Product } from '../../lib/products'
import { cn } from '../../lib/utils'

export type RowActions = {
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

export function ColorSwatch({ color }: { color: Product['color'] }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2">
      <span
        className="size-3.5 shrink-0 rounded-full ring-1 ring-tinta/20"
        style={{ backgroundColor: color.hex }}
        aria-hidden="true"
      />
      <span className="truncate">{color.name}</span>
    </span>
  )
}

/** Tamanho num quadro, como na etiqueta de tamanho costurada na roupa. */
export function SizeLabel({ size }: { size: string }) {
  return (
    <span className="inline-flex h-7 min-w-8 items-center justify-center rounded-[4px] border border-tinta/35 px-1.5 text-xs font-bold text-foreground">
      <span className="sr-only">Tamanho </span>
      {size}
    </span>
  )
}

/** Quantidade em estoque; só baixo e esgotado ganham selo. */
export function StockIndicator({ stock, className }: { stock: number; className?: string }) {
  const status = stock === 0 ? 'out' : stock <= LOW_STOCK_THRESHOLD ? 'low' : 'ok'
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="font-semibold tabular-nums text-foreground">
        {stock}
        <span className="ml-0.5 text-xs font-medium text-muted-foreground">un.</span>
      </span>
      {status === 'low' && <StatusBadge tone="atencao">Baixo</StatusBadge>}
      {status === 'out' && <StatusBadge tone="erro">Esgotado</StatusBadge>}
    </span>
  )
}

export function ProductActions({
  product,
  onEdit,
  onDelete,
  className,
}: RowActions & { product: Product; className?: string }) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      <Button
        variant="ghost"
        size="icon"
        className="size-11 hover:text-primary md:size-9"
        aria-label={`Editar ${product.name}`}
        onClick={() => onEdit(product)}
      >
        <Pencil className="size-4" aria-hidden="true" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="size-11 hover:bg-erro-fundo hover:text-destructive md:size-9"
        aria-label={`Excluir ${product.name}`}
        onClick={() => onDelete(product)}
      >
        <Trash2 className="size-4" aria-hidden="true" />
      </Button>
    </div>
  )
}
