import Editor from '@monaco-editor/react'

type Props = {
  value: string
  onChange: (value: string) => void
  height?: string
  readOnly?: boolean
}

export function PythonEditor({ value, onChange, height = '260px', readOnly = false }: Props) {
  return (
    <div className="editor-shell">
      <Editor
        height={height}
        defaultLanguage="python"
        theme={document.documentElement.classList.contains('dark') ? 'vs-dark' : 'light'}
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
