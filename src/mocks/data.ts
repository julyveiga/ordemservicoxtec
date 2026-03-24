import type { AppUser, Client, ServiceOrder } from '../modules/service-orders/types'

export const mockUsers: AppUser[] = [
  { id: 'u-admin', name: 'Carlos Admin', email: 'admin@assistencia.com', role: 'admin' },
  { id: 'u-tech-1', name: 'Marcos Técnico', email: 'tec1@assistencia.com', role: 'technician' },
  { id: 'u-att-1', name: 'Ana Atendente', email: 'atendente@assistencia.com', role: 'attendant' },
]

export const mockClients: Client[] = [
  {
    id: 'c1',
    name: 'João Silva',
    phone: '(11) 98888-1111',
    email: 'joao@email.com',
    address: 'Rua das Flores, 120',
    neighborhood: 'Centro',
    city: 'São Paulo',
    zipCode: '01000-000',
    notes: 'Preferência por contato via WhatsApp',
    createdAt: '2026-03-20T09:00:00.000Z',
  },
  {
    id: 'c2',
    name: 'Maria Oliveira',
    phone: '(11) 97777-2222',
    address: 'Av. Brasil, 987',
    neighborhood: 'Jardins',
    city: 'São Paulo',
    zipCode: '01400-000',
    createdAt: '2026-03-21T11:30:00.000Z',
  },
]

export const mockOrders: ServiceOrder[] = [
  {
    id: 'os1',
    orderNumber: 'OS-2026-0001',
    openedAt: '2026-03-24T10:30:00.000Z',
    clientId: 'c1',
    technicianId: 'u-tech-1',
    product: 'Geladeira',
    brand: 'Brastemp',
    model: 'BRM44',
    voltage: '220V',
    serialNumber: 'A1B2C3',
    reportedIssue: 'Não está gelando',
    technicalDiagnosis: 'Vazamento no sistema e baixa carga de gás',
    executedService: 'Solda no vazamento e recarga de gás',
    replacedPartsText: 'Filtro secador',
    technicianName: 'Marcos Técnico',
    status: 'concluida',
    travelFee: 80,
    serviceFee: 320,
    discount: 20,
    totalAmount: 380,
    paymentMethod: 'Pix',
    concludedAt: '2026-03-24T13:00:00.000Z',
    warrantyDays: 90,
    warrantyStart: '2026-03-24',
    warrantyEnd: '2026-06-22',
    warrantyStatus: 'ativa',
    createdAt: '2026-03-24T10:30:00.000Z',
    updatedAt: '2026-03-24T13:00:00.000Z',
  },
]
