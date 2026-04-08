import styles from './Home.module.css'

const FEATURES = [
  {
    icon: '⚡',
    title: 'Live Previews',
    description: 'See components rendered in real-time with interactive examples.',
  },
  {
    icon: '🎛️',
    title: 'Prop Controls',
    description: 'Tweak props with controls and watch the component update instantly.',
  },
  {
    icon: '📋',
    title: 'Code Snippets',
    description: 'Copy ready-to-use code for every component and variant.',
  },
]

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.eyebrow}>Component Library</div>
        <h1 className={styles.title}>UI Playground</h1>
        <p className={styles.subtitle}>
          An interactive reference for building consistent, reusable interfaces.
          Explore components, tweak props, and copy code.
        </p>
        <div className={styles.actions}>
          <button className={styles.btnPrimary}>Browse Components</button>
          <button className={styles.btnSecondary}>View on GitHub</button>
        </div>
      </header>

      <section className={styles.features}>
        {FEATURES.map((f) => (
          <div key={f.title} className={styles.featureCard}>
            <span className={styles.featureIcon}>{f.icon}</span>
            <h3 className={styles.featureTitle}>{f.title}</h3>
            <p className={styles.featureDesc}>{f.description}</p>
          </div>
        ))}
      </section>

      <section className={styles.preview}>
        <div className={styles.previewHeader}>
          <h2 className={styles.sectionTitle}>Component Preview</h2>
          <p className={styles.sectionSubtitle}>
            Each page shows the component live, with controls to change props and the
            source code below.
          </p>
        </div>
        <div className={styles.mockDoc}>
          <div className={styles.mockToolbar}>
            <span className={styles.mockDot} style={{ background: '#ff5f57' }} />
            <span className={styles.mockDot} style={{ background: '#febc2e' }} />
            <span className={styles.mockDot} style={{ background: '#28c840' }} />
            <span className={styles.mockTabLabel}>Button.jsx</span>
          </div>
          <div className={styles.mockBody}>
            <div className={styles.mockCanvas}>
              <button className={styles.demoBtn}>Click me</button>
              <button className={styles.demoBtn} data-variant="outline">Outline</button>
              <button className={styles.demoBtn} data-variant="ghost">Ghost</button>
            </div>
            <div className={styles.mockControls}>
              <p className={styles.mockControlLabel}>Props</p>
              <div className={styles.mockProp}>
                <span>variant</span>
                <select className={styles.mockSelect} disabled>
                  <option>solid</option>
                </select>
              </div>
              <div className={styles.mockProp}>
                <span>size</span>
                <select className={styles.mockSelect} disabled>
                  <option>md</option>
                </select>
              </div>
              <div className={styles.mockProp}>
                <span>disabled</span>
                <input type="checkbox" disabled />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
