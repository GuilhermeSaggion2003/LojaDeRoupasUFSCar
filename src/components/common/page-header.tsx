import type { ReactNode } from 'react'

type Props = {
  title: string
  /** Linha de apoio abaixo do título (contagem, contexto). */
  description?: ReactNode
  /** Ação principal da tela, alinhada à direita. */
  action?: ReactNode
}

/** Cabeçalho padrão das telas internas (DESIGN.md, Components). */
export function PageHeader({ title, description, action }: Props) {
  return (
    <header className="flex items-end justify-between gap-4">
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="text-[1.75rem] leading-tight font-bold tracking-[-0.02em] text-balance text-foreground md:text-[2rem]">
          {title}
        </h1>
        {description && <p className="text-sm text-muted-foreground md:text-base">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  )
}
