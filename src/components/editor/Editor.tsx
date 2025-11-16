import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import CharacterCount from '@tiptap/extension-character-count'
import Highlight from '@tiptap/extension-highlight'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import TextAlign from '@tiptap/extension-text-align'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Image from '@tiptap/extension-image'
import Table from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'
import CodeBlockLowlight from '@tiptap/extension-code-block-lowlight'
import Typography from '@tiptap/extension-typography'
import Subscript from '@tiptap/extension-subscript'
import Superscript from '@tiptap/extension-superscript'
import { common, createLowlight } from 'lowlight'
import { useCallback, useEffect } from 'react'
import { useEditorStore } from '@/store/editorStore'
import { debounce } from '@/lib/utils'
import { Toolbar } from './Toolbar'
import { BubbleMenuBar } from './BubbleMenu'
import { FloatingMenuBar } from './FloatingMenu'
import { EditorFooter } from './EditorFooter'

const lowlight = createLowlight(common)

const CHARACTER_LIMIT = 50000

export function Editor() {
  const { updateCounts, setSaving, updateDocument, activeDocumentId, documents } =
    useEditorStore()

  const activeDocument = documents.find((doc) => doc.id === activeDocumentId)

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        codeBlock: false,
        heading: {
          levels: [1, 2, 3, 4],
        },
      }),
      Placeholder.configure({
        placeholder: ({ node }) => {
          if (node.type.name === 'heading') {
            return 'What's the title?'
          }
          return 'Start writing, or press "/" for commands...'
        },
      }),
      CharacterCount.configure({
        limit: CHARACTER_LIMIT,
      }),
      Highlight.configure({
        multicolor: true,
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
        defaultProtocol: 'https',
      }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      Image.configure({
        inline: true,
        allowBase64: true,
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableCell,
      TableHeader,
      CodeBlockLowlight.configure({
        lowlight,
      }),
      Typography,
      Subscript,
      Superscript,
    ],
    content: activeDocument?.content ?? '<p></p>',
    editorProps: {
      attributes: {
        class: 'tiptap prose prose-slate dark:prose-invert max-w-none focus:outline-none min-h-[500px]',
      },
    },
    onUpdate: ({ editor }) => {
      const json = JSON.stringify(editor.getJSON())
      const text = editor.getText()

      // Update word and character counts
      const words = text.trim() ? text.trim().split(/\s+/).length : 0
      const characters = editor.storage.characterCount.characters()
      updateCounts(words, characters)

      // Debounced save
      debouncedSave(json)
    },
  })

  // Debounced save function
  const debouncedSave = useCallback(
    debounce((content: string) => {
      if (activeDocumentId) {
        setSaving(true)
        updateDocument(activeDocumentId, content)
        setTimeout(() => setSaving(false), 500)
      }
    }, 1000),
    [activeDocumentId, updateDocument, setSaving]
  )

  // Update editor content when active document changes
  useEffect(() => {
    if (editor && activeDocument?.content) {
      const currentContent = JSON.stringify(editor.getJSON())
      if (currentContent !== activeDocument.content) {
        editor.commands.setContent(JSON.parse(activeDocument.content))
      }
    }
  }, [editor, activeDocumentId])

  if (!editor) {
    return (
      <div className="flex h-[500px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="rounded-lg border bg-card shadow-sm">
      <Toolbar editor={editor} />
      <BubbleMenuBar editor={editor} />
      <FloatingMenuBar editor={editor} />
      <div className="p-6">
        <EditorContent editor={editor} />
      </div>
      <EditorFooter editor={editor} />
    </div>
  )
}
