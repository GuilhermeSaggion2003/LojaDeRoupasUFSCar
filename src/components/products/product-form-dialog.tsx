import { useState, type FormEvent } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '../ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Field, fieldInputClass } from '../common/field'
import { Notice } from '../common/notice'
import {
  CATEGORIES,
  EMPTY_PRODUCT_FORM,
  SIZE_SUGGESTIONS,
  findDuplicate,
  productToFormValues,
  validateProductForm,
  type Category,
  type Product,
  type ProductFormErrors,
  type ProductFormValues,
  type ProductInput,
} from '../../lib/products'
import { describeFirestoreError } from '../../lib/products-db'
import { cn } from '../../lib/utils'

type Props = {
  /** Produto em edição; null para cadastrar um novo. */
  product: Product | null
  /** Catálogo atual, usado para impedir cadastros duplicados. */
  products: Product[]
  onClose: () => void
  onSubmit: (input: ProductInput) => Promise<void>
}

const CATEGORY_ITEMS = CATEGORIES.map((c) => ({ value: c, label: c }))

/** Ordem dos campos na tela, para levar o foco ao primeiro erro. */
const FIELD_ORDER: [keyof ProductFormErrors, string][] = [
  ['name', 'product-name'],
  ['category', 'product-category'],
  ['size', 'product-size'],
  ['colorName', 'product-color'],
  ['colorHex', 'product-color'],
  ['price', 'product-price'],
]

function focusFirstError(errors: ProductFormErrors) {
  const first = FIELD_ORDER.find(([key]) => errors[key])
  if (first) document.getElementById(first[1])?.focus()
}

export function ProductFormDialog({ product, products, onClose, onSubmit }: Props) {
  const isNew = product === null
  const [values, setValues] = useState<ProductFormValues>(() =>
    product ? productToFormValues(product) : EMPTY_PRODUCT_FORM,
  )
  const [errors, setErrors] = useState<ProductFormErrors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  function setField<K extends keyof ProductFormValues>(key: K, value: ProductFormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitError(null)

    const result = validateProductForm(values)
    if (!result.ok) {
      setErrors(result.errors)
      focusFirstError(result.errors)
      return
    }

    const duplicate = findDuplicate(products, result.input, product?.id)
    if (duplicate) {
      const duplicateErrors = { name: 'Já existe um produto com este nome, tamanho e cor.' }
      setErrors(duplicateErrors)
      focusFirstError(duplicateErrors)
      return
    }

    setSaving(true)
    try {
      await onSubmit(result.input)
    } catch (error) {
      console.error('Erro ao salvar produto:', error)
      setSubmitError(describeFirestoreError(error))
      setSaving(false)
    }
  }

  const colorError = errors.colorName ?? errors.colorHex

  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isNew ? 'Novo produto' : 'Editar produto'}</DialogTitle>
          <DialogDescription>
            {isNew
              ? 'Preencha os dados para cadastrar o produto no catálogo.'
              : 'Altere os dados do produto no catálogo.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <Field id="product-name" label="Nome" error={errors.name}>
            <input
              id="product-name"
              name="name"
              value={values.name}
              onChange={(e) => setField('name', e.target.value)}
              placeholder="Ex.: Camiseta Básica UFSCar"
              autoComplete="off"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'product-name-error' : undefined}
              className={fieldInputClass}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="product-category" label="Categoria" error={errors.category}>
              <Select
                items={CATEGORY_ITEMS}
                value={values.category || null}
                onValueChange={(value) => setField('category', (value ?? '') as Category | '')}
              >
                <SelectTrigger
                  id="product-category"
                  aria-invalid={Boolean(errors.category)}
                  aria-describedby={errors.category ? 'product-category-error' : undefined}
                  className="h-11! w-full rounded-campo bg-card px-3.5 text-base focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORY_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value} className="py-2 text-base">
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field id="product-size" label="Tamanho" error={errors.size}>
              <input
                id="product-size"
                name="size"
                list="product-size-suggestions"
                value={values.size}
                onChange={(e) => setField('size', e.target.value)}
                placeholder="Ex.: M, 40, Único"
                autoComplete="off"
                aria-invalid={Boolean(errors.size)}
                aria-describedby={errors.size ? 'product-size-error' : undefined}
                className={fieldInputClass}
              />
              <datalist id="product-size-suggestions">
                {SIZE_SUGGESTIONS.map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
            </Field>
          </div>

          <Field id="product-color" label="Cor" error={colorError}>
            <div className="flex gap-2">
              <label className="relative size-11 shrink-0 cursor-pointer overflow-hidden rounded-campo border border-input focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ring">
                <span className="sr-only">Escolher tonalidade</span>
                <input
                  type="color"
                  value={values.colorHex}
                  onChange={(e) => setField('colorHex', e.target.value)}
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                />
                <span
                  aria-hidden="true"
                  className="block size-full"
                  style={{ backgroundColor: values.colorHex }}
                />
              </label>
              <input
                id="product-color"
                name="colorName"
                value={values.colorName}
                onChange={(e) => setField('colorName', e.target.value)}
                placeholder="Ex.: Azul-marinho"
                autoComplete="off"
                aria-invalid={Boolean(errors.colorName)}
                aria-describedby={colorError ? 'product-color-error' : undefined}
                className={fieldInputClass}
              />
            </div>
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="product-price" label="Preço" error={errors.price}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-base text-muted-foreground"
                >
                  R$
                </span>
                <input
                  id="product-price"
                  name="price"
                  inputMode="decimal"
                  value={values.price}
                  onChange={(e) => setField('price', e.target.value)}
                  placeholder="0,00"
                  autoComplete="off"
                  aria-invalid={Boolean(errors.price)}
                  aria-describedby={errors.price ? 'product-price-error' : undefined}
                  className={cn(fieldInputClass, 'pl-11 tabular-nums')}
                />
              </div>
            </Field>

            {/* Estoque não é editável aqui: muda apenas por movimentações (módulo de Estoque). */}
            <div className="flex flex-col gap-1.5">
              <span className="text-sm font-semibold text-foreground">
                {isNew ? 'Estoque inicial' : 'Estoque atual'}
              </span>
              <p className="flex h-11 items-center text-base font-semibold tabular-nums text-foreground">
                {isNew ? 0 : product.stock}{' '}
                <span className="ml-1 font-normal text-muted-foreground">
                  {(isNew ? 0 : product.stock) === 1 ? 'unidade' : 'unidades'}
                </span>
              </p>
            </div>
          </div>

          <p className="-mt-2 text-sm text-muted-foreground">
            Entradas e saídas de mercadoria são registradas na tela Estoque.
          </p>

          {submitError && <Notice tone="error">{submitError}</Notice>}

          <DialogFooter className="pt-1">
            <Button type="button" variant="outline" size="lg" disabled={saving} onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" size="lg" disabled={saving}>
              {saving && (
                <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
              )}
              {saving ? 'Salvando…' : isNew ? 'Cadastrar produto' : 'Salvar alterações'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
