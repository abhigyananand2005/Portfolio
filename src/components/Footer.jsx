function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-professional">
        <div className="footer-brand">
          <a href="#home">
            AA<span>.</span>
          </a>

          <p>
            Software Engineering · Backend · Data · IoT
          </p>
        </div>

        <div className="footer-navigation">
          <a href="#projects">Projects</a>

          <a
            href="https://github.com/abhigyananand2005"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://linkedin.com/in/abhi2005"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a href="mailto:abhigyananand2005@gmail.com">
            Email ↗
          </a>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Abhigyan Anand</p>

          <p className="footer-tech">
            Built with React + Vite
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
