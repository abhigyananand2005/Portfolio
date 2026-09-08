import { projects } from "../data/portfolioData";

function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-heading-row">
          <div>
            <p className="section-label">Selected Engineering Work</p>

            <h2 className="section-title">
              Projects built around real problems.
            </h2>
          </div>

          <a
            href="https://github.com/abhigyananand2005"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            GitHub Profile ↗
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div>
                <div className="project-header">
                  <span className="project-number">
                    {project.number}
                  </span>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <p className="project-type">
                  {project.subtitle}
                </p>

                <h3>{project.title}</h3>

                <p>{project.description}</p>
              </div>

              <div>
                <div className="tags">
                  {project.stack.map((technology) => (
                    <span className="tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Source Code ↗
                    </a>
                  ) : (
                    <span>Source coming soon</span>
                  )}

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
