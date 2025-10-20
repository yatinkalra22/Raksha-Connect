import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

// Define the shape of our global state
interface AppState {
  user: { id?: string; name?: string } | null
  alerts: Array<{ id: string; severity: string; message: string }>
}

interface AppContextType {
  state: AppState
  setState: React.Dispatch<React.SetStateAction<AppState>>
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    user: null,
    alerts: [],
  })
  return <AppContext.Provider value={{ state, setState }}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppContext must be used within AppProvider')
  return ctx
}
