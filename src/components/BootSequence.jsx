import { useEffect, useState } from 'react'

const BOOT_LINES = [
  'Initializing Broadcast Terminal...',
  'Loading Communication Modules...',
  'Establishing WebSocket Connection...',
  'Authenticating User...',
  'Connection Established.',
]

export default function BootSequence({ onComplete }) {
  const [visibleLines, setVisibleLines] = useState([])
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    if (lineIndex >= BOOT_LINES.length) {
      const t = setTimeout(onComplete, 500)
      return () => clearTimeout(t)
    }

    const currentLine = BOOT_LINES[lineIndex]
    if (charIndex < currentLine.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 16)
      return () => clearTimeout(t)
    }

    const t = setTimeout(() => {
      setVisibleLines((prev) => [...prev, currentLine])
      setLineIndex((i) => i + 1)
      setCharIndex(0)
    }, 280)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lineIndex, charIndex])

  const currentPartial = lineIndex < BOOT_LINES.length ? BOOT_LINES[lineIndex].slice(0, charIndex) : ''

  return (
    <div className="fixed inset-0 bg-bg flex items-center justify-center font-mono">
      <div className="w-full max-w-xl px-6">
        <div className="border border-muted/30 bg-surface/60 rounded-sm p-6 border-glow">
          <div className="text-xs text-muted mb-4 tracking-widest">SYS::BOOT</div>
          {visibleLines.map((line, idx) => (
            <div key={idx} className="text-primary text-glow-soft text-sm mb-1">
              <span className="text-accent mr-2">&gt;</span>
              {line}
            </div>
          ))}
          {lineIndex < BOOT_LINES.length && (
            <div className="text-primary text-glow-soft text-sm mb-1">
              <span className="text-accent mr-2">&gt;</span>
              {currentPartial}
              <span className="cursor-blink text-accent">_</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
