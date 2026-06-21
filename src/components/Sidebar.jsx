const COMMANDS = ['/help', '/users', '/msg <user> <message>', '/clear']

export default function Sidebar({ status, users, uptime, mode, latency, username }) {
  const formatUptime = (s) => {
    const m = Math.floor(s / 60)
    const sec = s % 60
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }

  return (
    <aside className="hidden md:flex md:flex-col w-[25%] min-w-[230px] max-w-[320px] border-r border-muted/20 bg-surface px-4 py-5 overflow-y-auto border-glow shrink-0">
      <Section title="NETWORK STATUS">
        <div className="flex items-center gap-2 text-sm">
          <span
            className={`h-2 w-2 rounded-full ${status === 'ONLINE' ? 'bg-accent animate-pulse' : 'bg-error'} shadow-[0_0_8px_currentColor]`}
          />
          <span className={status === 'ONLINE' ? 'text-accent' : 'text-error'}>
            {status === 'ONLINE' ? '● CONNECTED' : '● DISCONNECTED'}
          </span>
        </div>
        <div className="text-[10px] text-muted mt-1 tracking-wider">
          MODE: {mode}
        </div>
      </Section>

      <Section title="ONLINE USERS">
        <ul className="space-y-1">
          {users.length === 0 && <li className="text-muted text-xs">no peers detected</li>}
          {users.map((u) => (
            <li key={u} className="text-sm flex items-center gap-1.5">
              <span className="text-accent">&gt;</span>
              <span className={u === username ? 'text-accent text-glow-soft' : 'text-primary'}>
                {u}
                {u === username ? ' (you)' : ''}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="AVAILABLE COMMANDS">
        <ul className="space-y-1">
          {COMMANDS.map((c) => (
            <li key={c} className="text-xs text-muted">
              <span className="text-accent/80">{c.split(' ')[0]}</span>
              {c.includes(' ') ? ' ' + c.split(' ').slice(1).join(' ') : ''}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="DIAGNOSTICS">
        <DiagRow label="UPTIME" value={formatUptime(uptime)} />
        <DiagRow label="LATENCY" value={`${latency}ms`} />
        <DiagRow label="CURRENT USER" value={username || '—'} />
      </Section>

      <div className="mt-auto pt-4 text-[10px] text-muted/50 tracking-wider">
        v1.0.0 // SECURE CHANNEL
      </div>
    </aside>
  )
}

function Section({ title, children }) {
  return (
    <div className="mb-6">
      <div className="text-[11px] text-muted tracking-[0.2em] mb-2 border-b border-muted/15 pb-1">
        {title}
      </div>
      {children}
    </div>
  )
}

function DiagRow({ label, value }) {
  return (
    <div className="flex items-center justify-between text-xs mb-1">
      <span className="text-muted">{label}</span>
      <span className="text-primary">{value}</span>
    </div>
  )
}
