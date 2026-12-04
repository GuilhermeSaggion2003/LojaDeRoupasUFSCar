import { Loader2 } from 'lucide-react'

/** Carregamento de uma área da tela. O texto deve terminar em "…". */
export function LoadingState({ label }: { label: string }) {
  return (
    <div
      role="status"
      className="flex items-center gap-2.5 rounded-painel border border-border bg-card px-6 py-10 text-sm text-muted-foreground sm:px-8"
    >
      <Loader2 className="size-4 animate-spin text-primary motion-reduce:animate-none" aria-hidden="true" />
      {label}
    </div>
  )
}
