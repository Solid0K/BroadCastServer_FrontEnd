import { useCallback, useEffect, useRef, useState } from 'react'
import { parseServerText } from '../utils/serverProtocol.js'

const WS_URL = 'wss://broadcastserver-final.onrender.com/chat'
const DEMO_BOTS = ['John', 'Sarah', 'Vex']
const DEMO_LINES = [
  'monitoring uplink stability...',
  'packet loss within tolerance.',
  'anyone reviewed the new relay nodes?',
  'signal strength looking good from sector 4.',
  'running diagnostics on node 7.',
  'all green on my end.',
]

let idCounter = 0
const nextId = () => `m_${Date.now()}_${idCounter++}`

function timestamp() {
  const d = new Date()
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  const ss = String(d.getSeconds()).padStart(2, '0')
  return `${hh}:${mm}:${ss}`
}

/**
 * Manages the WebSocket connection to the broadcast server.
 * Falls back to a local simulation mode if no server is reachable,
 * so the terminal is always fully demonstrable.
 */
export function useBroadcastSocket(username) {
  const [status, setStatus] = useState('CONNECTING') // CONNECTING | ONLINE | OFFLINE | ERROR
  const [mode, setMode] = useState('LIVE') // LIVE | SIMULATED
  const [messages, setMessages] = useState([])
  const [users, setUsers] = useState([])
  const [latency, setLatency] = useState(0)
  const [uptime, setUptime] = useState(0)

  const socketRef = useRef(null)
  const startTimeRef = useRef(Date.now())
  const simIntervalRef = useRef(null)
  const fallbackTimerRef = useRef(null)

  const pushMessage = useCallback((msg) => {
    setMessages((prev) => [...prev, { id: nextId(), time: timestamp(), ...msg }])
  }, [])

  const startSimulation = useCallback(() => {
    setMode('SIMULATED')
    setStatus('ONLINE')
    setUsers([username, ...DEMO_BOTS])
    pushMessage({ type: 'sys', text: 'No live server detected at ws://localhost:8080/chat' })
    pushMessage({ type: 'sys', text: 'Falling back to local simulation mode.' })
    pushMessage({ type: 'sys', text: `Connected to network as ${username}` })
    setLatency(12 + Math.floor(Math.random() * 20))

    let botIdx = 0
    simIntervalRef.current = setInterval(() => {
      const bot = DEMO_BOTS[botIdx % DEMO_BOTS.length]
      const line = DEMO_LINES[Math.floor(Math.random() * DEMO_LINES.length)]
      pushMessage({ type: 'public', user: bot, text: line })
      botIdx += 1
      setLatency(10 + Math.floor(Math.random() * 30))
    }, 9000)
  }, [pushMessage, username])

  useEffect(() => {
    if (!username) return undefined

    const connectStart = Date.now()
    let socket
    try {
      socket = new WebSocket(WS_URL)
      socketRef.current = socket
    } catch (err) {
      startSimulation()
      return undefined
    }

    fallbackTimerRef.current = setTimeout(() => {
      if (socket.readyState !== WebSocket.OPEN) {
        socket.close()
        startSimulation()
      }
    }, 3500)

    socket.onopen = () => {
      clearTimeout(fallbackTimerRef.current)
      setMode('LIVE')
      setStatus('ONLINE')
      setLatency(Date.now() - connectStart)
      pushMessage({ type: 'sys', text: 'WebSocket connection established.' })
      socket.send(`/username ${username}`)
      // ensure the local user shows up in the sidebar even if the server
      // never sends an explicit "users" list update
      setUsers((prev) => (prev.includes(username) ? prev : [...prev, username]))
      // the server only reports the user list on demand (/users), so ask
      // for it right after connecting to populate the sidebar
      setTimeout(() => socket.send('/users'), 300)
    }

    socket.onmessage = (event) => {
      const parsed = parseServerText(event.data)

      switch (parsed.kind) {
        case 'users':
          setUsers(parsed.users)
          return
        case 'join':
          setUsers((prev) => (prev.includes(parsed.user) ? prev : [...prev, parsed.user]))
          pushMessage({ type: 'join', user: parsed.user })
          // the user list just changed, so re-sync it with the server
          socket.send('/users')
          return
        case 'leave':
          setUsers((prev) => prev.filter((u) => u !== parsed.user))
          pushMessage({ type: 'leave', text: `${parsed.user} disconnected` })
          return
        case 'private':
          pushMessage({ type: 'private', user: parsed.user, text: parsed.text })
          return
        case 'error':
          pushMessage({ type: 'error', text: parsed.text })
          return
        case 'public':
          pushMessage({ type: 'public', user: parsed.user, text: parsed.text })
          return
        default:
          pushMessage({ type: 'sys', text: parsed.text })
      }
    }

    socket.onerror = () => {
      setStatus('ERROR')
    }

    socket.onclose = () => {
      if (mode === 'LIVE') {
        setStatus('OFFLINE')
        pushMessage({ type: 'leave', text: 'Connection to network lost.' })
      }
    }

    return () => {
      clearTimeout(fallbackTimerRef.current)
      clearInterval(simIntervalRef.current)
      try {
        socket.close()
      } catch (e) {
        /* ignore */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username])

  useEffect(() => {
    const t = setInterval(() => {
      setUptime(Math.floor((Date.now() - startTimeRef.current) / 1000))
    }, 1000)
    return () => clearInterval(t)
  }, [])

  const sendRaw = useCallback(
    (text) => {
      if (mode === 'LIVE' && socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
        socketRef.current.send(text)
        return true
      }
      return false
    },
    [mode]
  )

  const clearMessages = useCallback(() => setMessages([]), [])

  return {
    status,
    mode,
    messages,
    users,
    latency,
    uptime,
    pushMessage,
    sendRaw,
    clearMessages,
  }
}
