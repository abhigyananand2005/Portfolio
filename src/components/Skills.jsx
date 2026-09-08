import { skills } from "../data/portfolioData";

function Skills() {
  return (
    <section id="skills" className="section section-muted">
      <div className="container">
        <p className="section-label">Technical Skills</p>
        <h2 className="section-title">
          Technologies I use to solve practical problems.
        </h2>

        <div className="skills-grid">
          {skills.map((skillGroup) => (
            <article className="skill-card" key={skillGroup.category}>
              <h3>{skillGroup.category}</h3>

              <div className="tags">
                {skillGroup.items.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
