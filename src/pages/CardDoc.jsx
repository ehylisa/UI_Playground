import { useState } from 'react'
import Card from '../components/ui/Card/Card'
import PropsPanel from '../components/doc/PropsPanel'
import CodeSnippet from '../components/doc/CodeSnippet'
import { buildJSX } from '../lib/buildJSX'
import styles from './doc.module.css'

const DEFAULT_PROPS = {
  title: 'Card title',
  description: 'A short description that supports the title and gives extra context.',
  image: '',
  onClick: false,
}

const PROP_DEFS = [
  { name: 'title',       type: 'string'  },
  { name: 'description', type: 'string'  },
  { name: 'image',       type: 'string'  },
  { name: 'onClick',     type: 'boolean' },
]

export default function CardDoc() {
  const [props, setProps] = useState(DEFAULT_PROPS)
  function handleChange(name, value) {
    setProps(prev => ({ ...prev, [name]: value }))
  }

  // Map the onClick boolean to a real function for the live preview
  const previewProps = {
    ...props,
    onClick: props.onClick ? () => alert('Card clicked!') : undefined,
  }

  return (
    <div className={styles.page}>

      <header className={styles.header}>
        <p className={styles.category}>Components</p>
        <h1 className={styles.title}>Card</h1>
        <p className={styles.description}>
          A surface for grouping related content. Supports an optional image,
          title, description, and click handler.
        </p>
        <code className={styles.importLine}>
          import Card from './components/ui/Card/Card'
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
          <div className={styles.canvas} style={{ minHeight: '220px', padding: '32px' }}>
            <Card {...previewProps} />
          </div>
          <PropsPanel propDefs={PROP_DEFS} values={props} onChange={handleChange} />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Code</h2>
        <CodeSnippet code={buildJSX('Card', props)} />
      </section>

    </div>
  )
}
