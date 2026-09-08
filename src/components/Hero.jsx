function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">
            Computer Science & Data Science Graduate
          </p>

          <h1>
            I build <span>software, APIs, data solutions & IoT systems.</span>
          </h1>

          <p className="hero-description">
            I'm Abhigyan Anand, a developer focused on C++, backend engineering,
            data analytics, and practical systems that solve real-world
            problems.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View Projects
            </a>

            <a
              className="btn btn-secondary"
              href="/Abhigyan_Anand_Resume.pdf"
              download
            >
              Download Resume ↓
            </a>

            <a
              className="btn btn-secondary"
              href="https://github.com/abhigyananand2005"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>

          <div className="availability">
            <span className="status-dot"></span>
            Open to software engineering, backend, data and IoT opportunities
          </div>
        </div>

        <div className="terminal-card">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <p>abhigyan@portfolio:~</p>
          </div>

          <div className="terminal-body">
            <p>
              <span className="terminal-prompt">$</span> whoami
            </p>

            <p className="terminal-output">Abhigyan Anand</p>

            <p>
              <span className="terminal-prompt">$</span> cat skills.json
            </p>

            <div className="terminal-code">
              <p>{"{"}</p>
              <p>
                &nbsp;&nbsp;"languages": ["C++", "SQL", "JavaScript"],
              </p>
              <p>
                &nbsp;&nbsp;"backend": ["Node.js", "Express", "MongoDB"],
              </p>
              <p>
                &nbsp;&nbsp;"data": ["Power BI", "SQL", "Excel"],
              </p>
              <p>
                &nbsp;&nbsp;"iot": ["Arduino", "GPS", "GSM"]
              </p>
              <p>{"}"}</p>
            </div>

            <p>
              <span className="terminal-prompt">$</span> status
            </p>

            <p className="terminal-success">
              ✓ Building practical engineering projects
            </p>

            <p>
              <span className="terminal-prompt">$</span>
              <span className="terminal-cursor"> █</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
