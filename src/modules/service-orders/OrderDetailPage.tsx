import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { useRef } from 'react'
import { useParams } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { formatCurrency } from '../../lib/utils'
import { mockClients, mockOrders } from '../../mocks/data'

export function OrderDetailPage() {
  const { id = '' } = useParams()
  const printableRef = useRef<HTMLDivElement>(null)
  const order = mockOrders.find((item) => item.id === id)

  if (!order) return <p>Ordem não encontrada.</p>
  const safeOrder = order

  const client = mockClients.find((item) => item.id === safeOrder.clientId)

  async function handleGeneratePdf() {
    if (!printableRef.current) return
    const canvas = await html2canvas(printableRef.current)
    const imageData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({ unit: 'px', format: 'a4' })
    pdf.addImage(imageData, 'PNG', 20, 20, 550, 780)
    pdf.save(`${safeOrder.orderNumber}.pdf`)
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold">Detalhe da ordem</h1>
        <Button onClick={handleGeneratePdf}>Gerar PDF</Button>
      </div>
      <div ref={printableRef} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-base font-bold">{safeOrder.orderNumber}</p>
        <p className="text-sm">Cliente: {client?.name}</p>
        <p className="text-sm">Telefone: {client?.phone}</p>
        <p className="text-sm">Produto: {safeOrder.product} - {safeOrder.brand} {safeOrder.model}</p>
        <p className="text-sm">Defeito: {safeOrder.reportedIssue}</p>
        <p className="text-sm">Diagnóstico: {safeOrder.technicalDiagnosis}</p>
        <p className="text-sm">Serviço: {safeOrder.executedService}</p>
        <p className="text-sm">Total: {formatCurrency(safeOrder.totalAmount)}</p>
      </div>
    </section>
  )
}
