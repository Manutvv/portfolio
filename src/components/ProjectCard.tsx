import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      {project.video && (
        <video
          className="card-video"
          src={`${import.meta.env.BASE_URL}${project.video}`}
          controls
          preload="metadata"
          playsInline
        />
      )}
      <p className="mono card-context">{project.context}</p>
      <h3>{project.title}</h3>
      <p className="card-tagline">{project.tagline}</p>
      <p>{project.description}</p>
      <ul className="highlights">
        {project.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <ul className="tags">
        {project.stack.map((s) => (
          <li key={s} className="mono">
            {s}
          </li>
        ))}
      </ul>
      {(project.links || project.note) && (
        <div className="card-footer">
          {project.links?.map((l) => (
            <a key={l.href} href={l.href} className="card-link" target="_blank" rel="noreferrer">
              {l.label} →
            </a>
          ))}
          {project.note && <span className="card-note">{project.note}</span>}
        </div>
      )}
    </article>
  );
}
