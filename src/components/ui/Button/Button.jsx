import styles from './Button.module.css'

export default function Button({
  label = 'Button',
  variant = 'primary',
  size = 'medium',
  disabled = false,
}) {
  return (
    <button
      className={`${styles.btn} ${styles[variant]} ${styles[size]}`}
      disabled={disabled}
    >
      {label}
    </button>
  )
}
