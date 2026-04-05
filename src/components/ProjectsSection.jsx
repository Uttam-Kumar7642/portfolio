import { useRevealChildren } from '../hooks/useReveal'
import { projects } from '../data/portfolio'

export default function ProjectsSection() {
  const ref = useRevealChildren()

  return (
    <section className="section-full skills-bg" id="projects">
      <div className="section-inner" ref={ref}>
        <div className="section-eyebrow">
          <span className="section-num">04</span>
          <div className="section-line" />
          <span className="section-label-text">Projects</span>
        </div>
        <h2 className="section-title reveal">Things I've Built</h2>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              className={`project-card reveal reveal-delay-${Math.min((i % 3) + 1, 3)}`}
              key={project.num}
            >
              <div className="project-number">{project.num}</div>
              <div className="project-title">{project.title}</div>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span className="project-tag" key={tag}>{tag}</span>
                ))}
              </div>
              <span className="project-arrow">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
