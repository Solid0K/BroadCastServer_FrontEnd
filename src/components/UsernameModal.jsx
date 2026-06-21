import { useState } from 'react'

export default function UsernameModal({ onConnect }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) {
      setError('Username required.')
      return
    }
    if (!/^[a-zA-Z0-9_-]{2,16}$/.test(trimmed)) {
      setError('2-16 chars: letters, numbers, _ or -')
      return
    }
    onConnect(trimmed)
  }

  return (
    <div className="fixed inset-0 bg-bg/95 flex items-center justify-center font-mono z-40 px-4">
      <div className="w-full max-w-md border border-accent/30 bg-surface rounded-sm p-8 border-glow relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent/40" />
        <div className="text-xs tracking-[0.3em] text-muted mb-2">SESSION::INIT</div>
        <h1 className="text-accent text-glow text-lg font-semibold mb-6 tracking-wide">
          INITIALIZE USER SESSION
        </h1>

        <form onSubmit={handleSubmit}>
          <label className="block text-xs text-muted mb-2 tracking-wider">ENTER USERNAME:</label>
          <div className="flex items-center border border-muted/40 bg-bg rounded-sm px-3 py-2 mb-2 focus-within:border-accent transition-colors">
            <span className="text-accent mr-2">&gt;</span>
            <input
              autoFocus
              value={value}
              onChange={(e) => {
                setValue(e.target.value)
                if (error) setError('')
              }}
              maxLength={16}
              placeholder="krishna"
              className="bg-transparent outline-none flex-1 text-primary placeholder:text-muted/40 text-sm"
            />
            <span className="cursor-blink text-accent">_</span>
          </div>
          {error && <div className="text-error text-xs mb-3">[ERROR] {error}</div>}

          <button
            type="submit"
            className="w-full mt-4 border border-accent text-accent hover:bg-accent hover:text-bg transition-colors py-2 rounded-sm tracking-[0.2em] text-sm font-semibold"
          >
            [ CONNECT ]
          </button>
        </form>

        <div className="mt-6 text-[10px] text-muted/60 leading-relaxed">
          By connecting you will broadcast presence to all active nodes on
          the Realtime Communication Network.
        </div>
      </div>
    </div>
  )
}
