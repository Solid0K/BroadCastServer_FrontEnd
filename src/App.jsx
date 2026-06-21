import { useCallback, useState } from 'react'
import BootSequence from './components/BootSequence.jsx'
import UsernameModal from './components/UsernameModal.jsx'
import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import MessageFeed from './components/MessageFeed.jsx'
import TerminalInput from './components/TerminalInput.jsx'
import { useBroadcastSocket } from './hooks/useBroadcastSocket.js'
import { handleLocalCommand } from './utils/commands.js'

const STAGE = {
  BOOT: 'BOOT',
  LOGIN: 'LOGIN',
  TERMINAL: 'TERMINAL',
}

export default function App() {
  const [stage, setStage] = useState(STAGE.BOOT)
  const [username, setUsername] = useState('')

  const socket = useBroadcastSocket(stage === STAGE.TERMINAL ? username : null)

  const handleConnect = useCallback((name) => {
    setUsername(name)
    setStage(STAGE.TERMINAL)
  }, [])

  const handleSubmit = useCallback(
    (input) => {
      if (input.startsWith('/')) {
        handleLocalCommand({
          input,
          username,
          users: socket.users,
          pushMessage: socket.pushMessage,
          clearMessages: socket.clearMessages,
          sendRaw: socket.sendRaw,
          mode: socket.mode,
        })
        return
      }

      const sent = socket.sendRaw(input)
      // Always show the sender's own message immediately — don't wait
      // for the server to echo it back.
      socket.pushMessage({ type: 'public', user: username, text: input })
      if (!sent && socket.mode === 'LIVE') {
        socket.pushMessage({ type: 'error', text: 'Not connected — message not delivered.' })
      }
    },
    [username, socket]
  )

  return (
    <div className="h-screen w-screen bg-bg text-primary font-mono overflow-hidden relative crt-flicker">
      <div className="crt-scanlines" />
      <div className="crt-vignette" />

      {stage === STAGE.BOOT && <BootSequence onComplete={() => setStage(STAGE.LOGIN)} />}

      {stage === STAGE.LOGIN && <UsernameModal onConnect={handleConnect} />}

      {stage === STAGE.TERMINAL && (
        <div className="h-full w-full flex flex-col">
          <Header status={socket.status} latency={socket.latency} clientCount={socket.users.length} />
          <div className="flex flex-1 min-h-0">
            <Sidebar
              status={socket.status}
              users={socket.users}
              uptime={socket.uptime}
              mode={socket.mode}
              latency={socket.latency}
              username={username}
            />
            <main className="flex-1 flex flex-col min-h-0 bg-bg terminal-glow">
              <MessageFeed messages={socket.messages} />
              <TerminalInput username={username} onSubmit={handleSubmit} />
            </main>
          </div>
        </div>
      )}
    </div>
  )
}
