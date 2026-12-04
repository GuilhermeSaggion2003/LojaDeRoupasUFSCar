import { useEffect, useState } from 'react'
import { History, Lock, ShoppingCart } from 'lucide-react'
import { PosView } from '../components/sales/pos-view'
import { SalesHistoryView } from '../components/sales/sales-history-view'
import { EmptyState } from '../components/common/empty-state'
import { useSession } from '../hooks/use-session'
import { cn } from '../lib/utils'

export type VendasTab = 'pos' | 'history'

export default function VendasPage() {
  const { isGerente } = useSession()
  const [activeTab, setActiveTab] = useState<VendasTab>('pos')

  useEffect(() => {
    document.title =
      activeTab === 'pos'
        ? 'Frente de caixa | LojaDeRoupasUFSCar'
        : 'Histórico de vendas | LojaDeRoupasUFSCar'
  }, [activeTab])

  return (
    <div className="flex flex-col gap-6">
      {/* Abas: frente de caixa e histórico (gerente) */}
      <div className="flex border-b border-border">
        <nav aria-label="Vendas" className="-mb-px flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('pos')}
            className={cn(
              'flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors cursor-pointer',
              activeTab === 'pos'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground',
            )}
          >
            <ShoppingCart className="size-4" aria-hidden="true" />
            Frente de caixa
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={cn(
              'flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors cursor-pointer',
              activeTab === 'history'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground',
            )}
          >
            <History className="size-4" aria-hidden="true" />
            Histórico de vendas
            {!isGerente && (
              <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                <Lock className="size-2.5" aria-hidden="true" />
                Gerente
              </span>
            )}
          </button>
        </nav>
      </div>

      {/* Conteúdo da Aba Ativa */}
      {activeTab === 'pos' ? (
        <PosView />
      ) : isGerente ? (
        <SalesHistoryView />
      ) : (
        <EmptyState
          title="Acesso restrito ao gerente"
          description="O histórico de vendas é exclusivo do gerente."
        />
      )}
    </div>
  )
}
