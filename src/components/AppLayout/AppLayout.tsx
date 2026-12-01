import { useEffect, useState, type ReactNode } from 'react'
import { Menu } from 'lucide-react'
import { Sidebar } from '../Sidebar/Sidebar'
import { useProgress } from '../../hooks/useProgress'

export function AppLayout({ children }: { children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { progress, setProgress } = useProgress()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', progress.theme === 'dark')
  }, [progress.theme])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar open={drawerOpen} onClose={() => setDrawerOpen(false)} progress={progress} setProgress={setProgress} />
      <button className="mobile-menu" type="button" aria-label="Open navigation" onClick={() => setDrawerOpen(true)}>
        <Menu size={20} />
      </button>
      <main className="app-main">{children}</main>
    </div>
  )
}
