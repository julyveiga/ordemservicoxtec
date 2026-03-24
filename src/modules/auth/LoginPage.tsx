import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { useAuth } from './useAuth'

export function LoginPage() {
  const { user, loginAs } = useAuth()
  const [email, setEmail] = useState('tec1@assistencia.com')
  const [error, setError] = useState('')
  const logoSrc = `${import.meta.env.BASE_URL}logo-xtec.png`

  if (user) return <Navigate to="/" replace />

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const ok = loginAs(email)
    if (!ok) setError('Usuário não encontrado nos dados mockados.')
  }

  return (
    <section className="mx-auto mt-10 w-full max-w-sm rounded-2xl bg-white p-4 shadow-sm">
      <div className="mb-3 flex justify-center">
        <img src={logoSrc} alt="Xtec Eletrodomésticos" className="h-14 w-auto object-contain" />
      </div>
      <h1 className="mb-2 text-lg font-bold">Entrar no sistema</h1>
      <p className="mb-4 text-sm text-slate-500">Use: admin@assistencia.com ou tec1@assistencia.com</p>
      <form className="space-y-3" onSubmit={handleSubmit}>
        <Input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required />
        <Button className="w-full" type="submit">Entrar</Button>
      </form>
      {error && <p className="mt-2 text-xs text-rose-600">{error}</p>}
    </section>
  )
}
