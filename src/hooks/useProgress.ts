import { useEffect, useState } from 'react'
import { loadProgress, saveProgress, type LearnerProgress } from '../lib/progress'

export function useProgress() {
  const [progress, setProgress] = useState<LearnerProgress>(loadProgress)

  useEffect(() => {
    saveProgress(progress)
  }, [progress])

  return { progress, setProgress }
}
