import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table'
import { formatPrice, type Product } from '../../lib/products'
import { ColorSwatch, ProductActions, SizeLabel, StockIndicator, type RowActions } from './product-parts'

/** Catálogo no computador (md+). No celular, ver ProductCards. */
export function ProductsTable({ products, actions }: { products: Product[]; actions?: RowActions }) {
  return (
    <div className="hidden overflow-hidden rounded-painel border border-border bg-card md:block">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted hover:bg-muted">
            <TableHead className="h-11 pl-6 text-xs font-semibold text-muted-foreground">Produto</TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground">Tamanho</TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground">Cor</TableHead>
            <TableHead className="text-right text-xs font-semibold text-muted-foreground">Preço</TableHead>
            <TableHead className="text-xs font-semibold text-muted-foreground">Estoque</TableHead>
            {actions && (
              <TableHead className="pr-6">
                <span className="sr-only">Ações</span>
              </TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody>
          {products.map((product) => (
            <TableRow key={product.id} className="hover:bg-muted/60">
              <TableCell className="max-w-72 py-3 pl-6">
                <p className="truncate font-semibold text-foreground">{product.name}</p>
                <p className="text-sm text-muted-foreground">{product.category}</p>
              </TableCell>
              <TableCell>
                <SizeLabel size={product.size} />
              </TableCell>
              <TableCell className="max-w-44 text-muted-foreground">
                <ColorSwatch color={product.color} />
              </TableCell>
              <TableCell className="text-right text-base font-semibold tabular-nums text-foreground">
                {formatPrice(product.price)}
              </TableCell>
              <TableCell>
                <StockIndicator stock={product.stock} />
              </TableCell>
              {actions && (
                <TableCell className="pr-4">
                  <ProductActions product={product} {...actions} className="justify-end" />
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
