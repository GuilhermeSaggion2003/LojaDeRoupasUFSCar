import { useEffect } from 'react'
import { ReportsView } from '../components/reports/reports-view'
import { EmptyState } from '../components/common/empty-state'
import { PageHeader } from '../components/common/page-header'
import { useSession } from '../hooks/use-session'

export default function RelatoriosPage() {
  const { isGerente } = useSession()

  useEffect(() => {
    document.title = 'Relatórios | LojaDeRoupasUFSCar'
  }, [])

  // Relatórios são exclusivos do gerente. O funcionário que acessar a URL
  // diretamente vê o aviso e nenhuma consulta é feita ao Firestore.
  if (!isGerente) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title="Relatórios" />
        <EmptyState
          title="Acesso restrito ao gerente"
          description="Os relatórios são exclusivos do gerente."
        />
      </div>
    )
  }

  return <ReportsView />
}
