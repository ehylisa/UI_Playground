import { useState } from 'react'
import Badge from '../components/ui/Badge/Badge'
import PropsPanel from '../components/doc/PropsPanel'
import CodeSnippet from '../components/doc/CodeSnippet'
import { buildJSX } from '../lib/buildJSX'
import styles from './doc.module.css'

const DEFAULT_PROPS = {
  text: 'Badge',
  color: 'gray',
  size: 'medium',
}

const PROP_DEFS = [
  { name: 'text',  type: 'string' },
  { name: 'color', type: 'select', options: ['gray', 'red', 'green', 'blue', 'yellow'] },
  { name: 'size',  type: 'select', options: ['small', 'medium'] },
]

export default function BadgeDoc() {
  const [props, setProps] = useState(DEFAULT_PROPS)
  function handleChange(name, value) {
    setProps(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className={styles.page}>

      <header className={styles.header}>
        <p className={styles.category}>Components</p>
        <h1 className={styles.title}>Badge</h1>
        <p className={styles.description}>
          A small label for status, category, or metadata. Comes in five colors and two sizes.
        </p>
        <code className={styles.importLine}>
          import Badge from './components/ui/Badge/Badge'
        </code>
      </header>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Preview</h2>
          <button className={styles.resetBtn} onClick={() => setProps(DEFAULT_PROPS)}>
            Reset to defaults
          </button>
        </div>
        <div className={styles.previewCard}>
          <div className={styles.canvas}>
            <Badge {...props} />
          </div>
          <PropsPanel propDefs={PROP_DEFS} values={props} onChange={handleChange} />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Code</h2>
        <CodeSnippet code={buildJSX('Badge', props)} />
      </section>

    </div>
  )
}
