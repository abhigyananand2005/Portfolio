import { useEffect, useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);

    window.addEventListener("resize", closeMenu);

    return () => {
      window.removeEventListener("resize", closeMenu);
    };
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a
          href="#home"
          className="brand"
          aria-label="Abhigyan Anand home"
          onClick={handleNavClick}
        >
          AA<span className="brand-dot">.</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Credentials</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>

          <a
            className="nav-resume"
            href="/Abhigyan_Anand_Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume ↗
          </a>
        </nav>

        <button
          className={`mobile-menu-button ${menuOpen ? "active" : ""}`}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-navigation ${menuOpen ? "open" : ""}`}
      >
        <div className="container mobile-navigation-inner">
          <a href="#about" onClick={handleNavClick}>
            <span>01</span>
            About
          </a>

          <a href="#skills" onClick={handleNavClick}>
            <span>02</span>
            Skills
          </a>

          <a href="#projects" onClick={handleNavClick}>
            <span>03</span>
            Projects
          </a>

          <a href="#certifications" onClick={handleNavClick}>
            <span>04</span>
            Credentials
          </a>

          <a href="#education" onClick={handleNavClick}>
            <span>05</span>
            Education
          </a>

          <a href="#contact" onClick={handleNavClick}>
            <span>06</span>
            Contact
          </a>

          <a
            className="mobile-resume"
            href="/Abhigyan_Anand_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            onClick={handleNavClick}
          >
            View Resume ↗
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
