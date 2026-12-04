import { TECHNOLOGIES } from './techIcons'

function TechItem({ name, viewBox, paths, fillRule }) {
  return (
    <li className="tech-item">
      <svg
        className="tech-icon"
        viewBox={viewBox}
        aria-hidden="true"
        focusable="false"
      >
        {paths.map((path) => (
          <path key={path} d={path} fillRule={fillRule} />
        ))}
      </svg>
      <span>{name}</span>
    </li>
  )
}

function TechGroup({ duplicate = false }) {
  return (
    <ul className="tech-group" aria-hidden={duplicate || undefined}>
      {TECHNOLOGIES.map((tech) => (
        <TechItem key={tech.name} {...tech} />
      ))}
    </ul>
  )
}

function TechMarquee({ label = 'Technologies' }) {
  return (
    <div className="tech-marquee" role="region" aria-label={label}>
      <div className="tech-track">
        <TechGroup />
        <TechGroup duplicate />
      </div>
    </div>
  )
}

export default TechMarquee
