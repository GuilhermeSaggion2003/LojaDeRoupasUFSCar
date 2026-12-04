import { formatPrice, type Product } from '../../lib/products'
import { ColorSwatch, ProductActions, SizeLabel, StockIndicator, type RowActions } from './product-parts'

/** Catálogo no celular: uma lista num único painel, uma linha por produto. */
export function ProductCards({ products, actions }: { products: Product[]; actions?: RowActions }) {
  return (
    <ul className="flex flex-col divide-y divide-border overflow-hidden rounded-painel border border-border bg-card md:hidden">
      {products.map((product) => (
        <li key={product.id} className="flex flex-col gap-3 px-4 py-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-0.5">
              <h2 className="leading-snug font-semibold text-pretty break-words text-foreground">
                {product.name}
              </h2>
              <p className="text-sm text-muted-foreground">{product.category}</p>
            </div>
            {actions && <ProductActions product={product} {...actions} className="-mt-2 -mr-2" />}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3 text-sm text-muted-foreground">
              <SizeLabel size={product.size} />
              <ColorSwatch color={product.color} />
            </div>
            <p className="shrink-0 text-lg font-bold tabular-nums text-foreground">
              {formatPrice(product.price)}
            </p>
          </div>

          <p className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Estoque</span>
            <StockIndicator stock={product.stock} />
          </p>
        </li>
      ))}
    </ul>
  )
}
