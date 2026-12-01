import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { loadProgress, saveProgress, type LearnerProgress } from '../lib/progress'

type ProgressContextValue = {
  progress: LearnerProgress
  setProgress: React.Dispatch<React.SetStateAction<LearnerProgress>>
}

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<LearnerProgress>(loadProgress)

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  return <ProgressContext.Provider value={{ progress, setProgress }}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const context = useContext(ProgressContext)
  if (!context) throw new Error('useProgress must be used within a ProgressProvider')
  return context
}
