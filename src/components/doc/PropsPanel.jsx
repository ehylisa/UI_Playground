import styles from './PropsPanel.module.css'

export default function PropsPanel({ propDefs, values, onChange }) {
  return (
    <div className={styles.panel}>
      {propDefs.map(({ name, type, options }) => (
        <div key={name} className={styles.row}>
          <label className={styles.label} htmlFor={`prop-${name}`}>
            {name}
          </label>
          <div className={styles.control}>
            {type === 'string' && (
              <input
                id={`prop-${name}`}
                type="text"
                className={styles.textInput}
                value={values[name]}
                onChange={e => onChange(name, e.target.value)}
              />
            )}
            {type === 'select' && (
              <select
                id={`prop-${name}`}
                className={styles.select}
                value={values[name]}
                onChange={e => onChange(name, e.target.value)}
              >
                {options.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            )}
            {type === 'boolean' && (
              <button
                id={`prop-${name}`}
                role="switch"
                aria-checked={values[name]}
                className={`${styles.toggle} ${values[name] ? styles.toggleOn : ''}`}
                onClick={() => onChange(name, !values[name])}
              >
                <span className={styles.toggleThumb} />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
