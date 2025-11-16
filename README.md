# Modern Editor

A feature-rich text editor built with the latest web technologies. Powered by Tiptap, React 19, TypeScript, and Tailwind CSS v4.

## Tech Stack

- **React 19** - Latest React with improved performance
- **TypeScript 5.6** - Full type safety
- **Tiptap 2.10** - Headless, extensible rich-text editor
- **Tailwind CSS v4** - Next-gen utility-first CSS
- **Vite 6** - Lightning-fast development
- **Zustand 5** - Lightweight state management
- **Framer Motion 11** - Production-ready animations
- **Lucide React** - Beautiful icons

## Features

### Rich Text Editing
- **Text Formatting** - Bold, italic, underline, strikethrough, highlight
- **Headings** - H1, H2, H3, H4 with keyboard shortcuts
- **Lists** - Bullet, numbered, and task lists
- **Code** - Inline code and syntax-highlighted code blocks
- **Tables** - Resizable tables with header rows
- **Media** - Image embedding support
- **Links** - Auto-linking and manual link insertion

### Editor Experience
- **Bubble Menu** - Contextual formatting on text selection
- **Floating Menu** - Slash commands for quick block insertion
- **Keyboard Shortcuts** - Full keyboard navigation support
- **Character Count** - Real-time word and character tracking
- **Auto-save** - Debounced automatic saving
- **Reading Time** - Estimated reading time display

### Modern UI
- **Dark/Light Theme** - System preference detection
- **Responsive Design** - Mobile-friendly interface
- **Smooth Animations** - Framer Motion transitions
- **Accessible** - ARIA labels and keyboard navigation

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/nathannewyen/modern-editor.git
cd modern-editor

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### Build for Production

```bash
# Build the project
pnpm build

# Preview production build
pnpm preview
```

## Project Structure

```
modern-editor/
├── src/
│   ├── components/
│   │   ├── editor/
│   │   │   ├── Editor.tsx         # Main editor component
│   │   │   ├── Toolbar.tsx        # Formatting toolbar
│   │   │   ├── BubbleMenu.tsx     # Selection bubble menu
│   │   │   ├── FloatingMenu.tsx   # Slash command menu
│   │   │   └── EditorFooter.tsx   # Status bar
│   │   ├── ui/
│   │   │   └── Button.tsx         # Reusable button component
│   │   └── Header.tsx             # App header
│   ├── hooks/
│   │   ├── useLocalStorage.ts     # localStorage hook
│   │   └── useKeyboardShortcuts.ts # Keyboard shortcuts
│   ├── lib/
│   │   └── utils.ts               # Utility functions
│   ├── store/
│   │   └── editorStore.ts         # Zustand state
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                  # Tailwind + editor styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Bold | `Ctrl/Cmd + B` |
| Italic | `Ctrl/Cmd + I` |
| Underline | `Ctrl/Cmd + U` |
| Strikethrough | `Ctrl/Cmd + Shift + S` |
| Code | `Ctrl/Cmd + E` |
| Link | `Ctrl/Cmd + K` |
| Undo | `Ctrl/Cmd + Z` |
| Redo | `Ctrl/Cmd + Shift + Z` |
| Heading 1 | `Ctrl/Cmd + Alt + 1` |
| Heading 2 | `Ctrl/Cmd + Alt + 2` |
| Heading 3 | `Ctrl/Cmd + Alt + 3` |

## Slash Commands

Type `/` on a new line to access quick commands:
- `/h1` - Heading 1
- `/h2` - Heading 2
- `/h3` - Heading 3
- `/bullet` - Bullet list
- `/numbered` - Numbered list
- `/todo` - Task list
- `/quote` - Block quote
- `/code` - Code block
- `/table` - Insert table
- `/image` - Insert image
- `/divider` - Horizontal rule

## Configuration

### Tiptap Extensions

The editor includes these extensions:
- StarterKit (paragraphs, bold, italic, etc.)
- Placeholder
- CharacterCount
- Highlight
- Link
- Underline
- TextAlign
- TaskList & TaskItem
- Image
- Table, TableRow, TableCell, TableHeader
- CodeBlockLowlight (syntax highlighting)
- Typography
- Subscript & Superscript

### Theme Customization

Edit CSS custom properties in `src/index.css`:

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --background: 0 0% 100%;
  /* ... */
}

.dark {
  --primary: 217.2 91.2% 59.8%;
  --background: 222.2 84% 4.9%;
  /* ... */
}
```

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run ESLint |
| `pnpm test` | Run tests |
| `pnpm format` | Format code with Prettier |

## Contributing

Contributions are welcome! Please read our contributing guidelines before submitting a PR.

## License

MIT License - feel free to use in your own projects!

---

Built with modern web technologies for the best developer experience.
