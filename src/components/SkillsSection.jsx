import { useRevealChildren } from '../hooks/useReveal'
import { skills } from '../data/portfolio'

export default function SkillsSection() {
  const ref = useRevealChildren()

  return (
    <section className="section-full skills-bg" id="skills">
      <div className="section-inner" ref={ref}>
        <div className="section-eyebrow">
          <span className="section-num">02</span>
          <div className="section-line" />
          <span className="section-label-text">Skills</span>
        </div>
        <h2 className="section-title reveal">Tech Arsenal</h2>

        <div className="skills-grid">
          {skills.map(({ name, icon }, i) => (
            <div
              className={`skill-item reveal reveal-delay-${Math.min(i % 4 + 1, 3)}`}
              key={name}
            >
              <span className="skill-icon">{icon}</span>
              <span className="skill-name">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
