import { NavLink } from 'react-router-dom'
import styles from './Sidebar.module.css'

const NAV = [
  {
    label: 'Getting Started',
    items: [{ label: 'Introduction', to: '/' }],
  },
  {
    label: 'Components',
    items: [
      { label: 'Button', to: '/components/button' },
      { label: 'Input',  to: '/components/input' },
      { label: 'Badge',  soon: true },
      { label: 'Card',   to: '/components/card' },
    ],
  },
]

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoMark} />
        UI Playground
      </div>
      <nav className={styles.nav}>
        {NAV.map((group) => (
          <div key={group.label} className={styles.group}>
            <p className={styles.groupLabel}>{group.label}</p>
            <ul className={styles.list}>
              {group.items.map((item) => (
                <li key={item.label}>
                  {item.soon ? (
                    <span className={`${styles.link} ${styles.soon}`}>
                      {item.label}
                      <span className={styles.badge}>soon</span>
                    </span>
                  ) : (
                    <NavLink
                      to={item.to}
                      end
                      className={({ isActive }) =>
                        `${styles.link} ${isActive ? styles.active : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  )
}
