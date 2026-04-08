import { useState } from 'react'
import Input from '../components/ui/Input/Input'
import PropsPanel from '../components/doc/PropsPanel'
import CodeSnippet from '../components/doc/CodeSnippet'
import { buildJSX } from '../lib/buildJSX'
import styles from './doc.module.css'

const DEFAULT_PROPS = {
  placeholder: 'Enter text...',
  label: 'Label',
  type: 'text',
  error: '',
  disabled: false,
}

const PROP_DEFS = [
  { name: 'label',       type: 'string' },
  { name: 'placeholder', type: 'string' },
  { name: 'type',        type: 'select',  options: ['text', 'email', 'password'] },
  { name: 'error',       type: 'string' },
  { name: 'disabled',    type: 'boolean' },
]

export default function InputDoc() {
  const [props, setProps] = useState(DEFAULT_PROPS)
  function handleChange(name, value) {
    setProps(prev => ({ ...prev, [name]: value }))
  }

  return (
    <div className={styles.page}>

      <header className={styles.header}>
        <p className={styles.category}>Components</p>
        <h1 className={styles.title}>Input</h1>
        <p className={styles.description}>
          A text input field with support for labels, placeholder text,
          input types, error messages, and disabled state.
        </p>
        <code className={styles.importLine}>
          import Input from './components/ui/Input/Input'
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
            <Input {...props} />
          </div>
          <PropsPanel propDefs={PROP_DEFS} values={props} onChange={handleChange} />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Code</h2>
        <CodeSnippet code={buildJSX('Input', props)} />
      </section>

    </div>
  )
}
