import Editor from '@monaco-editor/react'
import { useEffect, useState } from 'react'

type Props = {
  value: string
  onChange: (value: string) => void
  height?: string
  readOnly?: boolean
}

export function PythonEditor({ value, onChange, height = '260px', readOnly = false }: Props) {
  const [theme, setTheme] = useState(() => document.documentElement.classList.contains('dark') ? 'vs-dark' : 'light')

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setTheme(document.documentElement.classList.contains('dark') ? 'vs-dark' : 'light')
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="editor-shell">
      <Editor
        height={height}
        defaultLanguage="python"
        theme={theme}
        value={value}
        onChange={(next) => onChange(next ?? '')}
        options={{
          readOnly,
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
          wordWrap: 'on',
        }}
      />
    </div>
  )
}
