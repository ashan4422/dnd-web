type LexicalNode = { children?: LexicalNode[]; text?: string }

/** Plain text of a Lexical rich-text value, for word counts and meta descriptions. */
export const lexicalToText = (value: unknown): string => {
  const root = (value as { root?: LexicalNode } | null | undefined)?.root
  if (!root) return ''
  const parts: string[] = []
  const walk = (node: LexicalNode) => {
    if (typeof node.text === 'string') parts.push(node.text)
    node.children?.forEach(walk)
  }
  walk(root)
  return parts.join(' ').replace(/\s+/g, ' ').trim()
}

export const wordCount = (text: string): number => (text ? text.split(/\s+/).filter(Boolean).length : 0)
