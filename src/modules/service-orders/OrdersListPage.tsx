import { Link } from 'react-router-dom'
import { mockClients, mockOrders } from '../../mocks/data'

const statusLabel: Record<string, string> = {
  aberta: 'Aberta',
  em_andamento: 'Em andamento',
  aguardando_peca: 'Aguardando peça',
  aprovada: 'Aprovada',
  concluida: 'Concluída',
  cancelada: 'Cancelada',
}

export function OrdersListPage() {
  return (
    <section className="space-y-3">
      <h1 className="text-lg font-bold">Ordens de serviço</h1>
      {mockOrders.map((order) => {
        const client = mockClients.find((item) => item.id === order.clientId)
        return (
          <Link
            key={order.id}
            to={`/orders/${order.id}`}
            className="block rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">{order.orderNumber}</p>
              <span className="rounded-full bg-sky-100 px-2 py-1 text-xs text-sky-700">
                {statusLabel[order.status]}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-700">{client?.name}</p>
            <p className="text-xs text-slate-500">{order.product} - {order.brand} {order.model}</p>
          </Link>
        )
      })}
    </section>
  )
}
