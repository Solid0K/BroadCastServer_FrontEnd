import { useEffect, useRef } from 'react'
import MessageLine from './MessageLine.jsx'

export default function MessageFeed({ messages }) {
  const bottomRef = useRef(null)
  const lastRenderedCount = useRef(0)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages.length])

  const newThreshold = Math.max(0, messages.length - 1)

  useEffect(() => {
    lastRenderedCount.current = messages.length
  }, [messages.length])

  return (
    <div className="flex-1 overflow-y-auto px-5 py-4 space-y-1.5 font-mono">
      {messages.length === 0 && (
        <div className="text-muted text-sm">awaiting transmission...</div>
      )}
      {messages.map((m, idx) => (
        <MessageLine key={m.id} message={m} isNew={idx === messages.length - 1} />
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
