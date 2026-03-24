import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { useAuth } from './modules/auth/useAuth'
import { LoginPage } from './modules/auth/LoginPage'
import { ClientHistoryPage } from './modules/clients/ClientHistoryPage'
import { AdminDashboardPage } from './modules/dashboard/AdminDashboardPage'
import { TechnicianDashboardPage } from './modules/dashboard/TechnicianDashboardPage'
import { ReportsPage } from './modules/reports/ReportsPage'
import { OrderDetailPage } from './modules/service-orders/OrderDetailPage'
import { OrderFormPage } from './modules/service-orders/OrderFormPage'
import { OrdersListPage } from './modules/service-orders/OrdersListPage'
import { WarrantyPage } from './modules/warranty/WarrantyPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}

function HomeRoute() {
  const { user } = useAuth()
  if (user?.role === 'admin') return <AdminDashboardPage />
  return <TechnicianDashboardPage />
}

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<ProtectedRoute><HomeRoute /></ProtectedRoute>} />
        <Route path="/orders/new" element={<ProtectedRoute><OrderFormPage /></ProtectedRoute>} />
        <Route path="/orders" element={<ProtectedRoute><OrdersListPage /></ProtectedRoute>} />
        <Route path="/orders/:id" element={<ProtectedRoute><OrderDetailPage /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute><AdminDashboardPage /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><ReportsPage /></ProtectedRoute>} />
        <Route path="/warranty" element={<ProtectedRoute><WarrantyPage /></ProtectedRoute>} />
        <Route path="/clients/history" element={<ProtectedRoute><ClientHistoryPage /></ProtectedRoute>} />
      </Routes>
    </AppShell>
  )
}
