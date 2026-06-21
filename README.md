# BROADCAST TERMINAL

A real-time WebSocket chat application styled as a Pip-Boy / CRT cybersecurity
console — built with React, Vite, Tailwind CSS, and the native WebSocket API.

## Stack

- React 18 (functional components + hooks only, no Redux)
- Vite
- Tailwind CSS
- Native browser WebSocket API

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL in your browser.

## Connecting to a server

The app connects to:

```
ws://localhost:8080/chat
```

On connect, it sends `/username <name>` as the first message. Expected
message format from the server is JSON, e.g.:

```json
{ "type": "public", "user": "John", "text": "Hello" }
{ "type": "sys", "text": "Server restarting in 5 minutes" }
{ "type": "join", "user": "Sarah" }
{ "type": "leave", "user": "Sarah" }
{ "type": "private", "user": "John", "text": "Can we talk?" }
{ "type": "error", "text": "User not found" }
{ "type": "users", "users": ["Krishna", "John", "Sarah"] }
{ "type": "pong", "t": 172839123 }
```

**No backend? No problem.** If no server responds within ~3.5s, the terminal
automatically falls back to a self-contained **simulation mode** so the UI
is fully demonstrable on its own — simulated users, latency, and command
responses included.

## Commands

- `/help` — list available commands
- `/users` — list users currently online
- `/msg <user> <message>` — send a private message
- `/clear` — clear the terminal feed

## Project structure

```
src/
  components/
    BootSequence.jsx     boot animation shown on first load
    UsernameModal.jsx    session init / username entry
    Header.jsx           top status bar
    Sidebar.jsx          network status, users, commands, diagnostics
    MessageFeed.jsx      scrolling message log
    MessageLine.jsx      single message with typewriter reveal
    TerminalInput.jsx    bottom command-line input
  hooks/
    useBroadcastSocket.js  WebSocket connection + simulation fallback
    useTypewriter.js       generic typewriter reveal hook
  utils/
    commands.js          slash-command parsing
  App.jsx
  index.css
  main.jsx
```
