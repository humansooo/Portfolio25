'use client'

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react'

type IntroState = { ready: boolean; finish: () => void }

const IntroContext = createContext<IntroState>({
  ready: true,
  finish: () => {},
})

export function IntroProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false)
  const finish = useCallback(() => setReady(true), [])
  return (
    <IntroContext.Provider value={{ ready, finish }}>
      {children}
    </IntroContext.Provider>
  )
}

export const useIntro = () => useContext(IntroContext)
