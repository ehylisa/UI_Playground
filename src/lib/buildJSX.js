/**
 * Generates a JSX string from a component name and its current props.
 *
 * - `label` prop is rendered as element children, not an attribute
 * - Empty strings are omitted
 * - Boolean `true` on event handlers (on*) renders as a function reference
 * - Boolean `true` on regular props uses JSX shorthand
 * - Boolean `false` and empty strings are omitted
 */
export function buildJSX(componentName, props) {
  const { label, ...rest } = props
  const attrs = []

  for (const [key, value] of Object.entries(rest)) {
    if (value === '' || value === null || value === undefined) continue

    if (typeof value === 'boolean') {
      if (!value) continue
      if (key.startsWith('on')) {
        // e.g. onClick={handleClick}
        const handlerName = 'handle' + key.charAt(2).toUpperCase() + key.slice(3)
        attrs.push(`${key}={${handlerName}}`)
      } else {
        attrs.push(key) // shorthand: disabled
      }
    } else {
      attrs.push(`${key}="${value}"`)
    }
  }

  const attrStr = attrs.length > 0 ? '\n  ' + attrs.join('\n  ') + '\n' : ''

  if (label !== undefined && label !== '') {
    const open = attrStr ? `<${componentName}${attrStr}>` : `<${componentName}>`
    return `${open}\n  ${label}\n</${componentName}>`
  }

  return `<${componentName}${attrStr}/>`
}
