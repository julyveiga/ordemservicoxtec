import { Link } from 'react-router-dom'
import { mockOrders } from '../../mocks/data'
import { Button } from '../../components/ui/Button'

export function TechnicianDashboardPage() {
  const openOrders = mockOrders.filter((item) => item.status !== 'concluida').length

  return (
    <section className="space-y-4">
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <img src="/logo-xtec.png" alt="Xtec Eletrodomésticos" className="h-12 w-auto" />
      </div>
      <h1 className="text-lg font-bold">Dashboard do técnico</h1>
      <div className="grid grid-cols-2 gap-3">
        <article className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Ordens em aberto</p>
          <p className="text-2xl font-bold">{openOrders}</p>
        </article>
        <article className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Concluídas hoje</p>
          <p className="text-2xl font-bold">1</p>
        </article>
      </div>
      <Link to="/orders/new">
        <Button className="w-full">Criar nova ordem</Button>
      </Link>
    </section>
  )
}
