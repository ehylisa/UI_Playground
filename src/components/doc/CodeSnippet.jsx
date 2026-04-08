import { useState } from 'react'
import { highlightJSX } from '../../lib/highlightJSX'
import styles from './CodeSnippet.module.css'

export default function CodeSnippet({ code }) {
  const [copied, setCopied] = useState(false)
  const tokens = highlightJSX(code)

  function handleCopy() {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    })
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <span className={styles.label}>JSX</span>
        <button className={styles.copyBtn} onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <pre className={styles.pre}>
        <code>
          {tokens.map((token, i) => (
            <span key={i} className={styles[token.type]}>
              {token.text}
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}
