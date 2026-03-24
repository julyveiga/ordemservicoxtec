export type UserRole = 'admin' | 'technician' | 'attendant'

export type ServiceOrderStatus =
  | 'aberta'
  | 'em_andamento'
  | 'aguardando_peca'
  | 'aprovada'
  | 'concluida'
  | 'cancelada'

export interface AppUser {
  id: string
  name: string
  email: string
  role: UserRole
}

export interface Client {
  id: string
  name: string
  phone: string
  email?: string
  address: string
  neighborhood: string
  city: string
  zipCode: string
  notes?: string
  createdAt: string
}

export interface ServiceOrder {
  id: string
  orderNumber: string
  openedAt: string
  clientId: string
  technicianId: string
  product: string
  brand: string
  model: string
  voltage: string
  serialNumber?: string
  reportedIssue: string
  technicalDiagnosis: string
  executedService: string
  replacedPartsText: string
  technicianName: string
  status: ServiceOrderStatus
  travelFee: number
  serviceFee: number
  discount: number
  totalAmount: number
  paymentMethod: string
  concludedAt?: string
  warrantyDays: number
  warrantyStart?: string
  warrantyEnd?: string
  warrantyStatus?: 'ativa' | 'vencida' | 'sem_garantia'
  internalNotes?: string
  customerSignatureUrl?: string
  attachments?: string[]
  createdAt: string
  updatedAt: string
}
