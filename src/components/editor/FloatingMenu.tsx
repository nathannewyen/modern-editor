import { FloatingMenu, type Editor } from '@tiptap/react'
import {
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  ListTodo,
  Quote,
  Code2,
  Table,
  Image,
  Minus,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCallback } from 'react'

interface FloatingMenuBarProps {
  editor: Editor
}

interface MenuItemProps {
  onClick: () => void
  icon: React.ReactNode
  label: string
  shortcut?: string
}

function MenuItem({ onClick, icon, label, shortcut }: MenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 rounded px-3 py-2 text-sm transition-colors',
        'hover:bg-accent hover:text-accent-foreground'
      )}
    >
      <span className="text-muted-foreground">{icon}</span>
      <span className="flex-1 text-left">{label}</span>
      {shortcut && (
        <span className="text-xs text-muted-foreground">{shortcut}</span>
      )}
    </button>
  )
}

export function FloatingMenuBar({ editor }: FloatingMenuBarProps) {
  const addImage = useCallback(() => {
    const url = window.prompt('Enter image URL:')
    if (url) {
      editor.chain().focus().setImage({ src: url }).run()
    }
  }, [editor])

  const addTable = useCallback(() => {
    editor
      .chain()
      .focus()
      .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
      .run()
  }, [editor])

  return (
    <FloatingMenu
      editor={editor}
      tippyOptions={{
        duration: 100,
        placement: 'bottom-start',
      }}
      className="floating-menu min-w-[200px] flex-col"
      shouldShow={({ state }) => {
        const { $from } = state.selection
        const currentLineText = $from.nodeBefore?.textContent ?? ''
        return currentLineText === '/'
      }}
    >
      <div className="p-1">
        <p className="mb-1 px-3 text-xs font-medium text-muted-foreground">
          Basic blocks
        </p>
        <MenuItem
          onClick={() =>
            editor.chain().focus().deleteRange({ from: editor.state.selection.from - 1, to: editor.state.selection.from }).toggleHeading({ level: 1 }).run()
          }
          icon={<Heading1 className="h-4 w-4" />}
          label="Heading 1"
          shortcut="#"
        />
        <MenuItem
          onClick={() =>
            editor.chain().focus().deleteRange({ from: editor.state.selection.from - 1, to: editor.state.selection.from }).toggleHeading({ level: 2 }).run()
          }
          icon={<Heading2 className="h-4 w-4" />}
          label="Heading 2"
          shortcut="##"
        />
        <MenuItem
          onClick={() =>
            editor.chain().focus().deleteRange({ from: editor.state.selection.from - 1, to: editor.state.selection.from }).toggleHeading({ level: 3 }).run()
          }
          icon={<Heading3 className="h-4 w-4" />}
          label="Heading 3"
          shortcut="###"
        />
        <MenuItem
          onClick={() =>
            editor.chain().focus().deleteRange({ from: editor.state.selection.from - 1, to: editor.state.selection.from }).toggleBulletList().run()
          }
          icon={<List className="h-4 w-4" />}
          label="Bullet list"
          shortcut="-"
        />
        <MenuItem
          onClick={() =>
            editor.chain().focus().deleteRange({ from: editor.state.selection.from - 1, to: editor.state.selection.from }).toggleOrderedList().run()
          }
          icon={<ListOrdered className="h-4 w-4" />}
          label="Numbered list"
          shortcut="1."
        />
        <MenuItem
          onClick={() =>
            editor.chain().focus().deleteRange({ from: editor.state.selection.from - 1, to: editor.state.selection.from }).toggleTaskList().run()
          }
          icon={<ListTodo className="h-4 w-4" />}
          label="Task list"
          shortcut="[]"
        />
        <MenuItem
          onClick={() =>
            editor.chain().focus().deleteRange({ from: editor.state.selection.from - 1, to: editor.state.selection.from }).toggleBlockquote().run()
          }
          icon={<Quote className="h-4 w-4" />}
          label="Quote"
          shortcut=">"
        />
        <MenuItem
          onClick={() =>
            editor.chain().focus().deleteRange({ from: editor.state.selection.from - 1, to: editor.state.selection.from }).toggleCodeBlock().run()
          }
          icon={<Code2 className="h-4 w-4" />}
          label="Code block"
          shortcut="```"
        />
        <MenuItem
          onClick={() => {
            editor.chain().focus().deleteRange({ from: editor.state.selection.from - 1, to: editor.state.selection.from }).run()
            addTable()
          }}
          icon={<Table className="h-4 w-4" />}
          label="Table"
        />
        <MenuItem
          onClick={() => {
            editor.chain().focus().deleteRange({ from: editor.state.selection.from - 1, to: editor.state.selection.from }).run()
            addImage()
          }}
          icon={<Image className="h-4 w-4" />}
          label="Image"
        />
        <MenuItem
          onClick={() =>
            editor.chain().focus().deleteRange({ from: editor.state.selection.from - 1, to: editor.state.selection.from }).setHorizontalRule().run()
          }
          icon={<Minus className="h-4 w-4" />}
          label="Divider"
          shortcut="---"
        />
      </div>
    </FloatingMenu>
  )
}
