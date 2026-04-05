import { useRevealChildren } from '../hooks/useReveal'
import { personalInfo, stats } from '../data/portfolio'

export default function AboutSection() {
  const ref = useRevealChildren()

  return (
    <section className="section" id="about" ref={ref}>
      <div className="section-eyebrow">
        <span className="section-num">01</span>
        <div className="section-line" />
        <span className="section-label-text">About</span>
      </div>
      <h2 className="section-title reveal">Who I Am</h2>

      <div className="about-grid">
        <div className="about-text reveal reveal-delay-1">
          <p>
            I'm a <strong>Fullstack Developer</strong> with 1+ year of hands-on experience building web applications
            in the MERN stack. Currently pursuing my Bachelor's in Computer Science at{' '}
            <strong>BPUT University</strong> (2022–2026), I blend academic knowledge with real-world development skills.
          </p>
          <p>
            My journey spans <strong>9 roles</strong> across companies like Infotact Solutions, Cognifyz Technologies,
            Ango Digital Technologies, WeIntern, and more — each shaping me into a versatile developer who can take
            a product from idea to deployment.
          </p>
          <p>
            I speak <strong>{personalInfo.languages.join(', ')}</strong> — and code in React, Node.js, Express,
            MongoDB, MySQL, and Python.
          </p>
          <p>
            📍 Based in <strong>Bhubaneswar, Odisha</strong> · Open to remote opportunities worldwide.
          </p>
        </div>

        <div>
          <div className="stats-grid reveal reveal-delay-2">
            {stats.map(({ num, label }) => (
              <div className="stat-card" key={label}>
                <div className="stat-num">{num}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
