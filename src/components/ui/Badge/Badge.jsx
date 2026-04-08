import styles from './Badge.module.css'

export default function Badge({
  text = 'Badge',
  color = 'gray',
  size = 'medium',
}) {
  return (
    <span className={`${styles.badge} ${styles[color]} ${styles[size]}`}>
      {text}
    </span>
  )
}
