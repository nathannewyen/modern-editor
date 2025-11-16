import { Editor } from '@/components/editor/Editor'
import { Header } from '@/components/Header'
import { useEditorStore } from '@/store/editorStore'

function App() {
  const { theme } = useEditorStore()

  return (
    <div className={theme}>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto max-w-4xl px-4 py-8">
          <Editor />
        </main>
      </div>
    </div>
  )
}

export default App
