import styles from './Input.module.css'

export default function Input({
  placeholder = '',
  label = '',
  type = 'text',
  error = '',
  disabled = false,
}) {
  return (
    <div className={styles.wrapper}>
      {label && (
        <label className={styles.label}>
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        className={`${styles.input} ${error ? styles.inputError : ''}`}
      />
      {error && (
        <p className={styles.error}>{error}</p>
      )}
    </div>
  )
}
