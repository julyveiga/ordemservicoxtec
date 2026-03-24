import { mockClients, mockOrders } from '../../mocks/data'

const statusMap = {
  aberta: 'Aberta',
  em_andamento: 'Em andamento',
  aguardando_peca: 'Aguardando peça',
  aprovada: 'Aprovada',
  concluida: 'Concluída',
  cancelada: 'Cancelada',
}

export function AdminDashboardPage() {
  const totalsByStatus = Object.entries(
    mockOrders.reduce<Record<string, number>>((acc, order) => {
      acc[order.status] = (acc[order.status] ?? 0) + 1
      return acc
    }, {}),
  )

  return (
    <section className="space-y-4">
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <img src="/logo-xtec.png" alt="Xtec Eletrodomésticos" className="h-12 w-auto" />
      </div>
      <h1 className="text-lg font-bold">Dashboard administrativo</h1>
      <div className="grid grid-cols-2 gap-3">
        <article className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Total de ordens</p>
          <p className="text-2xl font-bold">{mockOrders.length}</p>
        </article>
        <article className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Total de clientes</p>
          <p className="text-2xl font-bold">{mockClients.length}</p>
        </article>
      </div>
      <article className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="mb-2 text-sm font-semibold">Totais por status</h2>
        <div className="space-y-1 text-sm">
          {totalsByStatus.map(([status, total]) => (
            <p key={status}>
              {statusMap[status as keyof typeof statusMap]}: {total}
            </p>
          ))}
        </div>
      </article>
    </section>
  )
}
