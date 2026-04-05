import { useRevealChildren } from '../hooks/useReveal'
import { experiences } from '../data/portfolio'

export default function ExperienceSection() {
  const ref = useRevealChildren()

  return (
    <section className="section" id="experience" ref={ref}>
      <div className="section-eyebrow">
        <span className="section-num">03</span>
        <div className="section-line" />
        <span className="section-label-text">Experience</span>
      </div>
      <h2 className="section-title reveal">Work History</h2>

      <div className="timeline">
        <div className="timeline-track" />
        <div className="timeline-items">
          {experiences.map((exp, i) => (
            <div
              className={`timeline-item reveal reveal-delay-${Math.min(i % 3 + 1, 3)}`}
              key={`${exp.company}-${i}`}
            >
              <div className="timeline-left">
                <div className="timeline-period">{exp.period}</div>
                <span className="timeline-type-badge">{exp.type}</span>
              </div>
              <div className="timeline-right">
                <div className="timeline-company">{exp.company}</div>
                <div className="timeline-role">{exp.role}</div>
                <p className="timeline-desc">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
