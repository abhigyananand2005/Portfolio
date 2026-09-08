import { education } from "../data/portfolioData";

function Education() {
  return (
    <section id="education" className="section section-muted">
      <div className="container">
        <p className="section-label">Education</p>
        <h2 className="section-title">Academic foundation.</h2>

        <div className="timeline">
          {education.map((item) => (
            <article className="timeline-item" key={item.degree}>
              <div className="timeline-marker"></div>

              <div>
                <p className="timeline-period">{item.period}</p>
                <h3>{item.degree}</h3>
                <p>{item.institution}</p>
                <strong>{item.score}</strong>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
