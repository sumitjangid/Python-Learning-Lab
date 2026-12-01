import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout/AppLayout'
import { ChapterPage } from './pages/ChapterPage'
import { DashboardPage } from './pages/DashboardPage'
import { ScratchpadPage } from './pages/ScratchpadPage'
import { ProgressProvider } from './hooks/useProgress'

export default function App() {
  return (
    <ProgressProvider>
      <AppLayout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/chapters/:chapterId" element={<ChapterPage />} />
          <Route path="/scratchpad" element={<ScratchpadPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
    </ProgressProvider>
  )
}
