import { useRef, useState } from 'react'

export default function TerminalInput({ username, onSubmit }) {
  const [value, setValue] = useState('')
  const [history, setHistory] = useState([])
  const historyIndex = useRef(-1)
  const inputRef = useRef(null)

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const trimmed = value.trim()
      if (!trimmed) return
      onSubmit(trimmed)
      setHistory((h) => [...h, trimmed])
      historyIndex.current = -1
      setValue('')
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      const nextIdx =
        historyIndex.current === -1 ? history.length - 1 : Math.max(0, historyIndex.current - 1)
      historyIndex.current = nextIdx
      setValue(history[nextIdx])
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex.current === -1) return
      const nextIdx = historyIndex.current + 1
      if (nextIdx >= history.length) {
        historyIndex.current = -1
        setValue('')
      } else {
        historyIndex.current = nextIdx
        setValue(history[nextIdx])
      }
    }
  }

  return (
    <div
      className="shrink-0 border-t border-muted/20 bg-surface px-4 py-3 flex items-center gap-2 cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <span className="text-accent text-glow-soft text-sm whitespace-nowrap">
        {username}@broadcast:~$
      </span>
      <input
        ref={inputRef}
        autoFocus
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        spellCheck={false}
        autoComplete="off"
        placeholder="type a message or /help"
        className="flex-1 bg-transparent outline-none text-primary text-sm placeholder:text-muted/40"
      />
      <span className="cursor-blink text-accent select-none">_</span>
    </div>
  )
}
