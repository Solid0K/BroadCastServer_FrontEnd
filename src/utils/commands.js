export const HELP_TEXT = [
  'AVAILABLE COMMANDS:',
  '  /help                    show this list',
  '  /users                   list online users',
  '  /msg <user> <message>    send a private message',
  '  /clear                   clear the terminal feed',
]

/**
 * Handles a slash command locally (used in simulated mode, and as a
 * client-side responder for commands the server doesn't need to see).
 * Returns true if the input was a recognized command.
 */
export function handleLocalCommand({ input, username, users, pushMessage, clearMessages, sendRaw, mode }) {
  const trimmed = input.trim()
  if (!trimmed.startsWith('/')) return false

  const [cmd, ...rest] = trimmed.split(' ')
  const command = cmd.toLowerCase()

  switch (command) {
    case '/help': {
      HELP_TEXT.forEach((line) => pushMessage({ type: 'sys', text: line }))
      return true
    }
    case '/users': {
      pushMessage({ type: 'sys', text: `ONLINE USERS (${users.length}): ${users.join(', ')}` })
      return true
    }
    case '/clear': {
      clearMessages()
      return true
    }
    case '/msg': {
      const target = rest[0]
      const body = rest.slice(1).join(' ')
      if (!target || !body) {
        pushMessage({ type: 'error', text: 'Usage: /msg <user> <message>' })
        return true
      }
      if (!users.includes(target) && mode === 'SIMULATED') {
        pushMessage({ type: 'error', text: `User not found: ${target}` })
        return true
      }
      const sent = mode === 'LIVE' ? sendRaw(trimmed) : false
      pushMessage({ type: 'private', user: username, text: `to ${target}: ${body}` })
      if (!sent && mode === 'SIMULATED') {
        setTimeout(() => {
          pushMessage({ type: 'private', user: target, text: 'message received.' })
        }, 1500)
      }
      return true
    }
    case '/username': {
      // server-handled, ignore locally
      return true
    }
    default: {
      pushMessage({ type: 'error', text: `Unknown command: ${command}. Type /help for a list.` })
      return true
    }
  }
}
