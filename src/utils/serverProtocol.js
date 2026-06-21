/**
 * Parses the plain-text wire format produced by the Java @OnMessage handler:
 *
 *   "Active users: a, b, c"        -> response to /users
 *   "<name>:  has joined"          -> broadcast on /username (note double space,
 *                                      since the server does "name" + ": " + " has joined")
 *   "<name>:  has lefted"          -> broadcast on @OnClose (same double-space quirk,
 *                                      and yes, "lefted" — matches the server's actual text)
 *   "[PRIVATE] <name>: <text>"     -> response to /msg
 *   "User not found"               -> error, sent only to the /msg sender
 *   "Usage: /msg <user> <message>" -> error, sent only to a malformed /msg sender
 *   "<name>: <text>"               -> normal broadcast chat message
 *
 * Anything that doesn't match a known shape is treated as a raw system line.
 */
export function parseServerText(raw) {
  const text = String(raw)

  if (text.startsWith('Active users: ')) {
    const list = text
      .slice('Active users: '.length)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    return { kind: 'users', users: list }
  }

  const joinMatch = text.match(/^(.+?):\s+has joined$/)
  if (joinMatch) {
    return { kind: 'join', user: joinMatch[1] }
  }

  const leaveMatch = text.match(/^(.+?):\s+has lefted$/)
  if (leaveMatch) {
    return { kind: 'leave', user: leaveMatch[1] }
  }

  if (text.startsWith('[PRIVATE] ')) {
    const body = text.slice('[PRIVATE] '.length)
    const sep = body.indexOf(': ')
    if (sep !== -1) {
      return { kind: 'private', user: body.slice(0, sep), text: body.slice(sep + 2) }
    }
    return { kind: 'private', user: 'unknown', text: body }
  }

  if (text === 'User not found') {
    return { kind: 'error', text }
  }

  if (text.startsWith('Usage: ')) {
    return { kind: 'error', text }
  }

  const chatMatch = text.match(/^(.+?): (.*)$/)
  if (chatMatch) {
    return { kind: 'public', user: chatMatch[1], text: chatMatch[2] }
  }

  return { kind: 'sys', text }
}
