/**
 * Tokenizes a JSX string into typed segments for syntax highlighting.
 * Returns an array of { type, text } objects.
 *
 * Types: 'tag' | 'attr' | 'string' | 'bool-attr' | 'punct' | 'text' | 'space'
 */
export function highlightJSX(code) {
  const re = /("(?:[^"\\]|\\.)*"|\{[^}]*\}|<\/|<|\/?>|[A-Za-z][A-Za-z.]*|=|\s+|[^\s])/g
  const tokens = []
  let inTag = false
  let expectTagName = false
  let match

  while ((match = re.exec(code)) !== null) {
    const text = match[0]

    if (text === '<' || text === '</') {
      tokens.push({ type: 'punct', text })
      inTag = true
      expectTagName = true
      continue
    }

    if (text === '>' || text === '/>') {
      tokens.push({ type: 'punct', text })
      inTag = false
      expectTagName = false
      continue
    }

    if (expectTagName && /^[A-Za-z]/.test(text)) {
      tokens.push({ type: 'tag', text })
      expectTagName = false
      continue
    }

    if (text.startsWith('"')) {
      tokens.push({ type: 'string', text })
      continue
    }

    if (text === '=') {
      tokens.push({ type: 'punct', text })
      continue
    }

    if (/^\s+$/.test(text)) {
      tokens.push({ type: 'space', text })
      continue
    }

    if (inTag && /^[a-z]/.test(text)) {
      // peek: if next non-space token is '=', it's a value attr, otherwise boolean
      const remaining = code.slice(re.lastIndex)
      const isBool = !/^\s*=/.test(remaining)
      tokens.push({ type: isBool ? 'bool-attr' : 'attr', text })
      continue
    }

    tokens.push({ type: 'text', text })
  }

  return tokens
}
