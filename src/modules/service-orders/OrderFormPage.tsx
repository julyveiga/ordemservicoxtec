import { addDays, format } from 'date-fns'
import { useMemo, useRef, useState } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { mockClients } from '../../mocks/data'
import { formatCurrency, maskPhone, maskZipCode } from '../../lib/utils'
import { useAuth } from '../auth/useAuth'
import type { ServiceOrderStatus } from './types'

const statuses: Array<{ label: string; value: ServiceOrderStatus }> = [
  { label: 'Aberta', value: 'aberta' },
  { label: 'Em andamento', value: 'em_andamento' },
  { label: 'Aguardando peça', value: 'aguardando_peca' },
  { label: 'Aprovada', value: 'aprovada' },
  { label: 'Concluída', value: 'concluida' },
  { label: 'Cancelada', value: 'cancelada' },
]

const productOptions = ['Geladeira', 'Máquina de lavar', 'Micro-ondas', 'Fogão', 'Ar-condicionado']
const brandOptions = ['Brastemp', 'Consul', 'Electrolux', 'LG', 'Samsung']
const modelOptionsByBrand: Record<string, string[]> = {
  Brastemp: ['BRM44', 'BRE57', 'BWF15'],
  Consul: ['CWN11', 'CWH12', 'CRM50'],
  Electrolux: ['DFN41', 'LAC11', 'MEF41'],
  LG: ['WD11', 'GC-B569', 'AMNW09'],
  Samsung: ['RT38', 'WW11', 'AR09'],
}
const voltageOptions = ['110V', '220V', 'Bivolt']
const reportedIssueOptions = [
  'Não liga',
  'Não gela',
  'Não esquenta',
  'Vazando água',
  'Fazendo barulho excessivo',
]
const diagnosisOptions = [
  'Placa eletrônica com falha',
  'Compressor sem partida',
  'Termostato danificado',
  'Vazamento no sistema',
  'Motor com desgaste',
]
const executedServiceOptions = [
  'Troca de componente eletrônico',
  'Reparo de fiação',
  'Recarga de gás',
  'Limpeza técnica completa',
  'Ajuste e calibração',
]
const replacedPartsOptions = [
  'Sem troca de peças',
  'Placa eletrônica',
  'Termostato',
  'Compressor',
  'Motor',
  'Filtro secador',
]

export function OrderFormPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const signatureRef = useRef<SignatureCanvas>(null)
  const [phone, setPhone] = useState('')
  const [zipCode, setZipCode] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [orderNumber] = useState(() => `OS-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`)
  const [openedAt] = useState(() => format(new Date(), 'dd/MM/yyyy HH:mm'))
  const [travelFee, setTravelFee] = useState(0)
  const [serviceFee, setServiceFee] = useState(0)
  const [discount, setDiscount] = useState(0)
  const [warrantyDays, setWarrantyDays] = useState(90)
  const [signatureBase64, setSignatureBase64] = useState('')
  const [attachments, setAttachments] = useState<File[]>([])

  const total = useMemo(() => travelFee + serviceFee - discount, [travelFee, serviceFee, discount])
  const availableModels = selectedBrand ? (modelOptionsByBrand[selectedBrand] ?? []) : []
  const warrantyStart = new Date()
  const warrantyEnd = addDays(warrantyStart, warrantyDays)

  function saveSignature() {
    const raw = signatureRef.current
    if (!raw || raw.isEmpty()) return
    setSignatureBase64(raw.getTrimmedCanvas().toDataURL('image/png'))
  }

  function handleAttachmentChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    setAttachments(files)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    saveSignature()
    navigate('/orders')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-base font-bold">Dados iniciais</h2>
        <div className="grid gap-3">
          <Input value={orderNumber} readOnly />
          <Input value={openedAt} readOnly />
          <select className="rounded-xl border border-slate-300 px-3 py-3 text-sm">
            {mockClients.map((client) => (
              <option key={client.id}>{client.name}</option>
            ))}
          </select>
          <Input
            placeholder="Telefone"
            value={phone}
            onChange={(event) => setPhone(maskPhone(event.target.value))}
          />
          <Input
            placeholder="CEP"
            value={zipCode}
            onChange={(event) => setZipCode(maskZipCode(event.target.value))}
          />
        </div>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-base font-bold">Equipamento e atendimento</h2>
        <div className="grid gap-3">
          <select className="rounded-xl border border-slate-300 px-3 py-3 text-sm" required>
            <option value="">Selecione o produto</option>
            {productOptions.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <select
            className="rounded-xl border border-slate-300 px-3 py-3 text-sm"
            required
            value={selectedBrand}
            onChange={(event) => setSelectedBrand(event.target.value)}
          >
            <option value="">Selecione a marca</option>
            {brandOptions.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <select
            className="rounded-xl border border-slate-300 px-3 py-3 text-sm disabled:bg-slate-100"
            required
            disabled={!selectedBrand}
          >
            <option value="">
              {selectedBrand ? 'Selecione o modelo' : 'Selecione a marca primeiro'}
            </option>
            {availableModels.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <select className="rounded-xl border border-slate-300 px-3 py-3 text-sm" required>
            <option value="">Selecione a voltagem</option>
            {voltageOptions.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <select className="rounded-xl border border-slate-300 px-3 py-3 text-sm" required>
            <option value="">Selecione o defeito reclamado</option>
            {reportedIssueOptions.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <select className="rounded-xl border border-slate-300 px-3 py-3 text-sm" required>
            <option value="">Selecione o diagnóstico técnico</option>
            {diagnosisOptions.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <select className="rounded-xl border border-slate-300 px-3 py-3 text-sm" required>
            <option value="">Selecione o serviço executado</option>
            {executedServiceOptions.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <select className="rounded-xl border border-slate-300 px-3 py-3 text-sm" required>
            <option value="">Selecione as peças trocadas</option>
            {replacedPartsOptions.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
          <Input value={user?.name ?? ''} readOnly />
          <select className="rounded-xl border border-slate-300 px-3 py-3 text-sm">
            {statuses.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
          <textarea
            className="min-h-24 rounded-xl border border-slate-300 p-3 text-sm"
            placeholder="Observação final (opcional)"
          />
        </div>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-base font-bold">Valores e garantia</h2>
        <div className="grid gap-3">
          <Input type="number" placeholder="Deslocamento" onChange={(e) => setTravelFee(Number(e.target.value || 0))} />
          <Input type="number" placeholder="Serviço" onChange={(e) => setServiceFee(Number(e.target.value || 0))} />
          <Input type="number" placeholder="Desconto" onChange={(e) => setDiscount(Number(e.target.value || 0))} />
          <div className="rounded-xl bg-slate-100 p-3 text-sm">Total: {formatCurrency(total)}</div>
          <Input type="number" placeholder="Garantia (dias)" value={warrantyDays} onChange={(e) => setWarrantyDays(Number(e.target.value || 0))} />
          <div className="rounded-xl bg-slate-100 p-3 text-sm">
            Início: {format(warrantyStart, 'dd/MM/yyyy')} | Fim: {format(warrantyEnd, 'dd/MM/yyyy')}
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 text-base font-bold">Fotos e assinatura</h2>
        <div className="grid gap-3">
          <Input type="file" multiple accept="image/*" onChange={handleAttachmentChange} />
          <p className="text-xs text-slate-500">{attachments.length} arquivo(s) selecionado(s)</p>
          <div className="rounded-xl border border-slate-300 p-2">
            <SignatureCanvas
              ref={signatureRef}
              canvasProps={{ className: 'h-36 w-full rounded-lg bg-slate-50' }}
            />
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="secondary" onClick={() => signatureRef.current?.clear()}>
              Limpar assinatura
            </Button>
            <Button type="button" variant="secondary" onClick={saveSignature}>
              Salvar assinatura
            </Button>
          </div>
          {signatureBase64 && (
            <img src={signatureBase64} alt="Assinatura do cliente" className="h-20 rounded border border-slate-200 bg-white" />
          )}
        </div>
      </section>

      <Button type="submit" className="w-full">Salvar ordem de serviço</Button>
    </form>
  )
}
