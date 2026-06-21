import { useEffect, useState } from 'react'

const STYLES = {
  public: { color: 'text-primary', label: null },
  sys: { color: 'text-accent text-glow-soft', label: '[SYS]' },
  join: { color: 'text-accent', label: '[SYS]' },
  leave: { color: 'text-warning', label: '[SYS]' },
  private: { color: 'text-cyan', label: '[PRIVATE]' },
  error: { color: 'text-error', label: '[ERROR]' },
}

export default function MessageLine({ message, isNew }) {
  const { type, user, text, time } = message
  const style = STYLES[type] || STYLES.public

  const fullLine = buildLine({ type, user, text, time })
  const [revealed, setRevealed] = useState(isNew ? '' : fullLine)
  const [typing, setTyping] = useState(isNew)

  useEffect(() => {
    if (!isNew) return undefined
    let i = 0
    const interval = setInterval(() => {
      i += 1
      setRevealed(fullLine.slice(0, i))
      if (i >= fullLine.length) {
        clearInterval(interval)
        setTyping(false)
      }
    }, 8)
    return () => clearInterval(interval)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      className={`text-sm leading-relaxed ${style.color} ${isNew ? 'animate-fadeInUp' : ''} break-words`}
    >
      {revealed}
      {typing && <span className="cursor-blink text-accent">_</span>}
    </div>
  )
}

function buildLine({ type, user, text, time }) {
  switch (type) {
    case 'public':
      return `[${time}] ${user}: ${text}`
    case 'private':
      return `[PRIVATE] ${user}: ${text}`
    case 'sys':
      return `[SYS] ${text}`
    case 'join':
      return `[SYS] ${user} joined the network`
    case 'leave':
      return `[SYS] ${text || `${user} disconnected`}`
    case 'error':
      return `[ERROR] ${text}`
    default:
      return text || ''
  }
}
