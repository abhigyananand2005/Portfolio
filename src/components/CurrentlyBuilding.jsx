import { currentlyBuilding } from "../data/portfolioData";

function CurrentlyBuilding() {
  return (
    <section className="section building-section">
      <div className="container">
        <div className="building-heading">
          <div>
            <p className="section-label">Development Log</p>

            <h2 className="section-title">
              Currently building.
            </h2>
          </div>

          <div className="building-live">
            <span className="status-dot"></span>
            Active development
          </div>
        </div>

        <div className="building-list">
          {currentlyBuilding.map((project) => (
            <article
              className="building-item"
              key={project.number}
            >
              <div className="building-number">
                {project.number}
              </div>

              <div className="building-content">
                <div className="building-title-row">
                  <h3>{project.title}</h3>

                  <span>{project.status}</span>
                </div>

                <p>{project.description}</p>

                <div className="tags">
                  {project.stack.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CurrentlyBuilding;
