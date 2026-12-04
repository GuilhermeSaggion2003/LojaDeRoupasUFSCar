import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog'
import type { Product } from '../../lib/products'

type Props = {
  product: Product | null
  onCancel: () => void
  onConfirm: () => void
}

export function DeleteProductDialog({ product, onCancel, onConfirm }: Props) {
  return (
    <AlertDialog open={product !== null} onOpenChange={(open) => !open && onCancel()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir produto?</AlertDialogTitle>
          <AlertDialogDescription className="text-base">
            {product ? (
              <>
                <strong className="font-semibold text-foreground">{product.name}</strong> (tamanho{' '}
                {product.size}, {product.color.name}) sai do catálogo. Esta ação não pode ser desfeita.
              </>
            ) : null}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel size="lg">Cancelar</AlertDialogCancel>
          <AlertDialogAction size="lg" variant="destructive" onClick={onConfirm}>
            Excluir produto
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
