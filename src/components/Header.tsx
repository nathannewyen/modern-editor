import { Moon, Sun, FileText, Download, Plus, Trash2 } from 'lucide-react'
import { useEditorStore } from '@/store/editorStore'
import { cn, downloadFile } from '@/lib/utils'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function Header() {
  const {
    theme,
    toggleTheme,
    documents,
    activeDocumentId,
    createDocument,
    deleteDocument,
    setActiveDocument,
  } = useEditorStore()

  const [showDocumentList, setShowDocumentList] = useState(false)

  const activeDocument = documents.find((doc) => doc.id === activeDocumentId)

  const handleExportMarkdown = () => {
    if (activeDocument?.content) {
      const content = JSON.parse(activeDocument.content)
      // Simple conversion to markdown (could be more sophisticated)
      const markdown = contentToMarkdown(content)
      downloadFile(markdown, `${activeDocument.title}.md`, 'text/markdown')
    }
  }

  const handleExportHTML = () => {
    if (activeDocument?.content) {
      const content = JSON.parse(activeDocument.content)
      const html = contentToHTML(content)
      downloadFile(html, `${activeDocument.title}.html`, 'text/html')
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <h1 className="flex items-center gap-2 text-xl font-bold">
            <FileText className="h-5 w-5 text-primary" />
            <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
              Modern Editor
            </span>
          </h1>

          {/* Document selector */}
          <div className="relative">
            <button
              onClick={() => setShowDocumentList(!showDocumentList)}
              className={cn(
                'flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm transition-colors',
                'hover:bg-accent'
              )}
            >
              <span className="max-w-[150px] truncate">
                {activeDocument?.title ?? 'Select document'}
              </span>
            </button>

            <AnimatePresence>
              {showDocumentList && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute left-0 top-full z-10 mt-1 w-64 rounded-lg border bg-popover p-2 shadow-lg"
                >
                  <div className="mb-2 flex items-center justify-between px-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      Documents
                    </span>
                    <button
                      onClick={() => {
                        createDocument()
                        setShowDocumentList(false)
                      }}
                      className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="max-h-60 overflow-y-auto">
                    {documents.length === 0 ? (
                      <p className="px-2 py-4 text-center text-sm text-muted-foreground">
                        No documents yet
                      </p>
                    ) : (
                      documents.map((doc) => (
                        <div
                          key={doc.id}
                          className={cn(
                            'group flex items-center justify-between rounded-md px-2 py-2',
                            'cursor-pointer transition-colors hover:bg-accent',
                            doc.id === activeDocumentId && 'bg-accent'
                          )}
                          onClick={() => {
                            setActiveDocument(doc.id)
                            setShowDocumentList(false)
                          }}
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">
                              {doc.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(doc.updatedAt).toLocaleDateString()}
                            </p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteDocument(doc.id)
                            }}
                            className="rounded p-1 opacity-0 transition-opacity hover:bg-destructive hover:text-destructive-foreground group-hover:opacity-100"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Export dropdown */}
          <div className="relative group">
            <button
              className={cn(
                'flex items-center gap-2 rounded-md px-3 py-1.5 text-sm',
                'border transition-colors hover:bg-accent'
              )}
            >
              <Download className="h-4 w-4" />
              Export
            </button>
            <div className="absolute right-0 top-full z-10 mt-1 hidden min-w-[120px] rounded-lg border bg-popover p-1 shadow-lg group-hover:block">
              <button
                onClick={handleExportMarkdown}
                className="w-full rounded px-3 py-1.5 text-left text-sm hover:bg-accent"
              >
                Markdown
              </button>
              <button
                onClick={handleExportHTML}
                className="w-full rounded px-3 py-1.5 text-left text-sm hover:bg-accent"
              >
                HTML
              </button>
            </div>
          </div>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className={cn(
              'rounded-md p-2 transition-colors',
              'hover:bg-accent hover:text-accent-foreground'
            )}
          >
            <AnimatePresence mode="wait">
              {theme === 'dark' ? (
                <motion.div
                  key="moon"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Moon className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="sun"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Sun className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </header>
  )
}

// Helper functions for export
function contentToMarkdown(content: { type: string; content?: unknown[] }): string {
  // Simplified markdown conversion
  return JSON.stringify(content, null, 2)
}

function contentToHTML(content: { type: string; content?: unknown[] }): string {
  // Simplified HTML conversion
  const htmlContent = JSON.stringify(content, null, 2)
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Document</title>
</head>
<body>
  <pre>${htmlContent}</pre>
</body>
</html>`
}
