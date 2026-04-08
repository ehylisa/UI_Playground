import { useState } from 'react'
import Button from '../components/ui/Button/Button'
import PropsPanel from '../components/doc/PropsPanel'
import CodeSnippet from '../components/doc/CodeSnippet'
import { buildJSX } from '../lib/buildJSX'
import styles from './doc.module.css'

const DEFAULT_PROPS = {
  label: 'Button',
  variant: 'primary',
  size: 'medium',
  disabled: false,
}

const PROP_DEFS = [
  { name: 'label',   type: 'string' },
  { name: 'variant', type: 'select',  options: ['primary', 'secondary', 'ghost'] },
  { name: 'size',    type: 'select',  options: ['small', 'medium', 'large']      },
  { name: 'disabled',type: 'boolean' },
]

export default function ButtonDoc() {
  const [props, setProps] = useState(DEFAULT_PROPS)
  function handleChange(name, value) {
    setProps(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className={styles.page}>

      <header className={styles.header}>
        <p className={styles.category}>Components</p>
        <h1 className={styles.title}>Button</h1>
        <p className={styles.description}>
          Triggers an action or event. Supports multiple visual variants and
          sizes, with full keyboard and disabled-state support.
        </p>
        <code className={styles.importLine}>
          import Button from './components/ui/Button/Button'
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
            <Button {...props} />
          </div>
          <PropsPanel propDefs={PROP_DEFS} values={props} onChange={handleChange} />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Code</h2>
        <CodeSnippet code={buildJSX('Button', props)} />
      </section>

    </div>
  )
}
