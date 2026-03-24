import { useMemo, useState } from 'react'
import { mockUsers } from '../../mocks/data'
import type { AppUser } from '../service-orders/types'
import type { AuthContextValue } from './auth-context'
import { AuthContext } from './auth-context'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null)

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loginAs(email) {
        const found = mockUsers.find((item) => item.email === email)
        if (!found) return false
        setUser(found)
        return true
      },
      logout() {
        setUser(null)
      },
    }),
    [user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
