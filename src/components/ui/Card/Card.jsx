import styles from './Card.module.css'

export default function Card({
  title = 'Card title',
  description = '',
  image = '',
  onClick,
}) {
  return (
    <div
      className={`${styles.card} ${onClick ? styles.clickable : ''}`}
      onClick={onClick}
    >
      {image && (
        <div className={styles.imageWrapper}>
          <img src={image} alt="" className={styles.image} />
        </div>
      )}
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        {description && (
          <p className={styles.description}>{description}</p>
        )}
      </div>
    </div>
  )
}
