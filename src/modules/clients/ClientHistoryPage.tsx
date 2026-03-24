import { mockClients, mockOrders } from '../../mocks/data'

export function ClientHistoryPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold">Histórico por cliente</h1>
      {mockClients.map((client) => {
        const orders = mockOrders.filter((order) => order.clientId === client.id)
        return (
          <article key={client.id} className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm font-semibold">{client.name}</p>
            <p className="text-xs text-slate-500">{client.phone}</p>
            <p className="mt-2 text-xs text-slate-600">Ordens: {orders.length}</p>
          </article>
        )
      })}
    </section>
  )
}
