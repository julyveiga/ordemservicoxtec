import { mockOrders } from '../../mocks/data'

export function WarrantyPage() {
  const active = mockOrders.filter((item) => item.warrantyStatus === 'ativa')
  const expired = mockOrders.filter((item) => item.warrantyStatus === 'vencida')

  return (
    <section className="space-y-4">
      <h1 className="text-lg font-bold">Garantias</h1>
      <div className="grid grid-cols-2 gap-3">
        <article className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Ativas</p>
          <p className="text-2xl font-bold">{active.length}</p>
        </article>
        <article className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Vencidas</p>
          <p className="text-2xl font-bold">{expired.length}</p>
        </article>
      </div>
    </section>
  )
}
