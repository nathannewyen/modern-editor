import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Document {
  id: string
  title: string
  content: string
  createdAt: Date
  updatedAt: Date
}

interface EditorState {
  theme: 'light' | 'dark'
  documents: Document[]
  activeDocumentId: string | null
  wordCount: number
  characterCount: number
  isSaving: boolean
  lastSaved: Date | null

  // Actions
  toggleTheme: () => void
  setTheme: (theme: 'light' | 'dark') => void
  createDocument: () => string
  updateDocument: (id: string, content: string) => void
  deleteDocument: (id: string) => void
  setActiveDocument: (id: string | null) => void
  updateCounts: (words: number, characters: number) => void
  setSaving: (saving: boolean) => void
}

const generateId = () => Math.random().toString(36).substring(2, 15)

export const useEditorStore = create<EditorState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      documents: [],
      activeDocumentId: null,
      wordCount: 0,
      characterCount: 0,
      isSaving: false,
      lastSaved: null,

      toggleTheme: () => {
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        }))
      },

      setTheme: (theme) => {
        set({ theme })
      },

      createDocument: () => {
        const newDocument: Document = {
          id: generateId(),
          title: 'Untitled Document',
          content: '',
          createdAt: new Date(),
          updatedAt: new Date(),
        }

        set((state) => ({
          documents: [...state.documents, newDocument],
          activeDocumentId: newDocument.id,
        }))

        return newDocument.id
      },

      updateDocument: (id, content) => {
        set((state) => ({
          documents: state.documents.map((doc) =>
            doc.id === id
              ? { ...doc, content, updatedAt: new Date() }
              : doc
          ),
          lastSaved: new Date(),
        }))
      },

      deleteDocument: (id) => {
        const { documents, activeDocumentId } = get()

        set({
          documents: documents.filter((doc) => doc.id !== id),
          activeDocumentId:
            activeDocumentId === id
              ? documents.find((doc) => doc.id !== id)?.id ?? null
              : activeDocumentId,
        })
      },

      setActiveDocument: (id) => {
        set({ activeDocumentId: id })
      },

      updateCounts: (words, characters) => {
        set({ wordCount: words, characterCount: characters })
      },

      setSaving: (saving) => {
        set({ isSaving: saving })
      },
    }),
    {
      name: 'editor-storage',
      partialize: (state) => ({
        theme: state.theme,
        documents: state.documents,
        activeDocumentId: state.activeDocumentId,
      }),
    }
  )
)
