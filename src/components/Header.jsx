export default function Header({ status, latency, clientCount }) {
  const isOnline = status === 'ONLINE'
  const statusColor = isOnline ? 'text-accent' : status === 'ERROR' ? 'text-error' : 'text-warning'
  const dotColor = isOnline ? 'bg-accent' : status === 'ERROR' ? 'bg-error' : 'bg-warning'

  return (
    <header className="flex items-center justify-between border-b border-muted/20 bg-surface px-5 py-3 shrink-0">
      <div>
        <h1 className="text-accent text-glow text-base sm:text-lg font-bold tracking-[0.15em]">
          BROADCAST TERMINAL
        </h1>
        <p className="text-muted text-[11px] tracking-widest mt-0.5">
          REALTIME COMMUNICATION NETWORK
        </p>
      </div>

      <div className="flex items-center gap-5 text-[11px] tracking-wider">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 rounded-full ${dotColor} ${isOnline ? 'animate-pulse' : ''} shadow-[0_0_8px_currentColor]`} />
          <span className={statusColor}>STATUS: {status}</span>
        </div>
        <div className="hidden sm:block text-primary/80">
          LATENCY: <span className="text-primary">{latency}ms</span>
        </div>
        <div className="hidden sm:block text-primary/80">
          CLIENTS: <span className="text-primary">{clientCount}</span>
        </div>
      </div>
    </header>
  )
}
