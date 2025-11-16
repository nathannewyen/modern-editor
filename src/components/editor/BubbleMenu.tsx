import { BubbleMenu, type Editor } from '@tiptap/react'
import { Bold, Italic, Underline, Strikethrough, Code, Link, Highlighter } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState, useCallback } from 'react'

interface BubbleMenuBarProps {
  editor: Editor
}

interface MenuButtonProps {
  onClick: () => void
  isActive?: boolean
  children: React.ReactNode
  title: string
}

function MenuButton({ onClick, isActive, children, title }: MenuButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={cn(
        'rounded p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
        isActive && 'bg-accent text-accent-foreground'
      )}
    >
      {children}
    </button>
  )
}

export function BubbleMenuBar({ editor }: BubbleMenuBarProps) {
  const [showLinkInput, setShowLinkInput] = useState(false)
  const [linkUrl, setLinkUrl] = useState('')

  const setLink = useCallback(() => {
    if (linkUrl) {
      editor.chain().focus().extendMarkRange('link').setLink({ href: linkUrl }).run()
    } else {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
    }
    setShowLinkInput(false)
    setLinkUrl('')
  }, [editor, linkUrl])

  const removeLink = useCallback(() => {
    editor.chain().focus().extendMarkRange('link').unsetLink().run()
  }, [editor])

  return (
    <BubbleMenu
      editor={editor}
      tippyOptions={{
        duration: 100,
        placement: 'top',
      }}
      className="bubble-menu"
    >
      {showLinkInput ? (
        <div className="flex items-center gap-2">
          <input
            type="url"
            placeholder="https://..."
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') setLink()
              if (e.key === 'Escape') setShowLinkInput(false)
            }}
            className="w-48 rounded border-0 bg-transparent px-2 py-1 text-sm focus:outline-none"
            autoFocus
          />
          <button
            onClick={setLink}
            className="rounded bg-primary px-2 py-1 text-xs text-primary-foreground hover:bg-primary/90"
          >
            Save
          </button>
          <button
            onClick={() => setShowLinkInput(false)}
            className="rounded px-2 py-1 text-xs text-muted-foreground hover:bg-accent"
          >
            Cancel
          </button>
        </div>
      ) : (
        <>
          <MenuButton
            onClick={() => editor.chain().focus().toggleBold().run()}
            isActive={editor.isActive('bold')}
            title="Bold"
          >
            <Bold className="h-4 w-4" />
          </MenuButton>
          <MenuButton
            onClick={() => editor.chain().focus().toggleItalic().run()}
            isActive={editor.isActive('italic')}
            title="Italic"
          >
            <Italic className="h-4 w-4" />
          </MenuButton>
          <MenuButton
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            isActive={editor.isActive('underline')}
            title="Underline"
          >
            <Underline className="h-4 w-4" />
          </MenuButton>
          <MenuButton
            onClick={() => editor.chain().focus().toggleStrike().run()}
            isActive={editor.isActive('strike')}
            title="Strikethrough"
          >
            <Strikethrough className="h-4 w-4" />
          </MenuButton>
          <MenuButton
            onClick={() => editor.chain().focus().toggleCode().run()}
            isActive={editor.isActive('code')}
            title="Code"
          >
            <Code className="h-4 w-4" />
          </MenuButton>
          <MenuButton
            onClick={() => editor.chain().focus().toggleHighlight().run()}
            isActive={editor.isActive('highlight')}
            title="Highlight"
          >
            <Highlighter className="h-4 w-4" />
          </MenuButton>
          <div className="mx-0.5 h-4 w-px bg-border" />
          {editor.isActive('link') ? (
            <MenuButton onClick={removeLink} isActive title="Remove link">
              <Link className="h-4 w-4" />
            </MenuButton>
          ) : (
            <MenuButton
              onClick={() => {
                setLinkUrl(editor.getAttributes('link').href ?? '')
                setShowLinkInput(true)
              }}
              title="Add link"
            >
              <Link className="h-4 w-4" />
            </MenuButton>
          )}
        </>
      )}
    </BubbleMenu>
  )
}
