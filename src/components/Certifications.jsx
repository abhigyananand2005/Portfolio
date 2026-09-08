import { certifications } from "../data/portfolioData";

function Certifications() {
  return (
    <section id="certifications" className="section section-muted">
      <div className="container">
        <p className="section-label">Credentials</p>

        <h2 className="section-title">
          Certifications & professional learning.
        </h2>

        <div className="certifications-grid">
          {certifications.map((certification, index) => (
            <article
              className="certification-card"
              key={`${certification.issuer}-${certification.title}`}
            >
              <div className="certification-top">
                <span className="certification-index">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="certification-category">
                  {certification.category}
                </span>
              </div>

              <h3>{certification.title}</h3>

              <p>{certification.issuer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
