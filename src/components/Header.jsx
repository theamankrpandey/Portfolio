import { useEffect, useState } from "react";

function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("portfolio-theme") === "night"
  );

  useEffect(() => {
    const handleScroll = () => setIsSticky(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("portfolio-night", isDark);
    localStorage.setItem("portfolio-theme", isDark ? "night" : "day");
  }, [isDark]);

  return (
    <header className={`site-header ${isSticky ? "sticky" : ""}`}>
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#hero" aria-label="Aman Pandey home">
          AMAN<span>.</span>
        </a>

        <div className="nav-actions">
          <button
            type="button"
            className="theme-toggle"
            aria-label="Toggle day and night mode"
            onClick={() => setIsDark((prev) => !prev)}
          >
            <span aria-hidden="true">{isDark ? "☀" : "☾"}</span>
          </button>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle navigation menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        <div className={`nav-panel ${isMenuOpen ? "open" : ""}`}>
          <ul className="nav-links">
            <li>
              <a href="#hero" onClick={() => setIsMenuOpen(false)}>Home</a>
            </li>
            <li>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            </li>
            <li>
              <a href="#toolkit" onClick={() => setIsMenuOpen(false)}>Toolkit</a>
            </li>
            <li>
              <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
            </li>
            <li>
              <a href="#process" onClick={() => setIsMenuOpen(false)}>Process</a>
            </li>
            <li>
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
            </li>
          </ul>

          <a className="nav-cta" href="mailto:ap5766708@gmail.com">
            Let&apos;s Talk
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Header;
