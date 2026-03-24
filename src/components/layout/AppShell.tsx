import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../../modules/auth/useAuth'

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth()
  const logoSrc = `${import.meta.env.BASE_URL}logo-xtec.png`

  return (
    <div className="mx-auto min-h-screen w-full max-w-6xl bg-slate-50">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-2">
            <img src={logoSrc} alt="Xtec Eletrodomésticos" className="h-9 w-auto object-contain" />
            <span className="text-base font-bold text-slate-900">OS Assist</span>
          </Link>
          {user && (
            <button onClick={logout} className="text-sm text-slate-600">
              Sair
            </button>
          )}
        </div>
      </header>
      {user && (
        <nav className="grid grid-cols-4 border-b border-slate-200 bg-white text-xs">
          <NavLink to="/" className="px-2 py-3 text-center">Início</NavLink>
          <NavLink to="/orders/new" className="px-2 py-3 text-center">Nova OS</NavLink>
          <NavLink to="/orders" className="px-2 py-3 text-center">Ordens</NavLink>
          <NavLink to="/admin" className="px-2 py-3 text-center">Admin</NavLink>
        </nav>
      )}
      <main className="p-4">{children}</main>
    </div>
  )
}
