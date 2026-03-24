import { createContext } from 'react'
import type { AppUser } from '../service-orders/types'

export interface AuthContextValue {
  user: AppUser | null
  loginAs: (email: string) => boolean
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
