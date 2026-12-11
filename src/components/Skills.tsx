import { skills } from "../data/projects";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">
        <span className="mono">02.</span> Skills
      </h2>
      <div className="skills">
        {skills.map((g) => (
          <div key={g.group} className="skill-group">
            <h3 className="mono">{g.group}</h3>
            <ul className="tags">
              {g.items.map((s) => (
                <li key={s} className="mono">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="muted">Currently learning: TypeScript in depth and PostgreSQL.</p>
    </section>
  );
}
