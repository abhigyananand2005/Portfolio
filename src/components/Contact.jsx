function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-card">
          <div className="contact-main">
            <p className="section-label">Let's Connect</p>

            <h2>
              Looking for an engineer who can work across software, data and
              connected systems?
            </h2>

            <p>
              I am currently open to Software Engineering, Backend Development,
              Data Analytics and related entry-level opportunities where I can
              contribute to real engineering problems and continue building
              production-level skills.
            </p>

            <div className="contact-availability">
              <span className="status-dot"></span>

              <span>Available for opportunities</span>

              <span className="contact-location">Noida, India</span>
            </div>
          </div>

          <div className="contact-links-panel">
            <a
              className="contact-link contact-link-primary"
              href="mailto:abhigyananand2005@gmail.com"
            >
              <div>
                <span className="contact-link-label">EMAIL</span>
                <strong>abhigyananand2005@gmail.com</strong>
              </div>

              <span className="contact-arrow">↗</span>
            </a>

            <a
              className="contact-link"
              href="https://linkedin.com/in/abhi2005"
              target="_blank"
              rel="noreferrer"
            >
              <div>
                <span className="contact-link-label">LINKEDIN</span>
                <strong>linkedin.com/in/abhi2005</strong>
              </div>

              <span className="contact-arrow">↗</span>
            </a>

            <a
              className="contact-link"
              href="https://github.com/abhigyananand2005"
              target="_blank"
              rel="noreferrer"
            >
              <div>
                <span className="contact-link-label">GITHUB</span>
                <strong>github.com/abhigyananand2005</strong>
              </div>

              <span className="contact-arrow">↗</span>
            </a>

            <a
              className="contact-link"
              href="/Abhigyan_Anand_Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <div>
                <span className="contact-link-label">RESUME</span>
                <strong>View professional resume</strong>
              </div>

              <span className="contact-arrow">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
