import { type Editor } from '@tiptap/react'
import { useEditorStore } from '@/store/editorStore'
import { formatNumber, getReadingTime } from '@/lib/utils'
import { Check, Loader2 } from 'lucide-react'

interface EditorFooterProps {
  editor: Editor
}

export function EditorFooter({ editor }: EditorFooterProps) {
  const { wordCount, characterCount, isSaving, lastSaved } = useEditorStore()

  const characterLimit = 50000
  const percentage = Math.round((characterCount / characterLimit) * 100)

  return (
    <div className="flex items-center justify-between border-t bg-muted/30 px-4 py-2 text-sm text-muted-foreground">
      <div className="flex items-center gap-4">
        <span>{formatNumber(wordCount)} words</span>
        <span>{formatNumber(characterCount)} characters</span>
        <span>{getReadingTime(wordCount)}</span>
      </div>

      <div className="flex items-center gap-4">
        {/* Character limit indicator */}
        <div className="flex items-center gap-2">
          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-muted">
            <div
              className={`h-full transition-all ${
                percentage > 90
                  ? 'bg-destructive'
                  : percentage > 70
                  ? 'bg-yellow-500'
                  : 'bg-primary'
              }`}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
          <span className="text-xs">{percentage}%</span>
        </div>

        {/* Save status */}
        <div className="flex items-center gap-1">
          {isSaving ? (
            <>
              <Loader2 className="h-3 w-3 animate-spin" />
              <span>Saving...</span>
            </>
          ) : lastSaved ? (
            <>
              <Check className="h-3 w-3 text-green-500" />
              <span>Saved</span>
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}
