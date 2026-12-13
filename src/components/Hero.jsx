import amanImage from "../assets/image/aman.jpeg";

function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Full-Stack Developer</span>
          <div className="hero-meta">
            <span className="availability-pill">
              <span className="availability-dot" aria-hidden="true" />
              Available for freelance work
            </span>
          </div>
          <h1>
            I build thoughtful digital experiences that feel polished,
            performant, and human.
          </h1>
          <p>
            I&apos;m Aman Kumar Pandey, a Computer Science engineer focused on
            building scalable web products with Python, Django, React, and modern
            frontend workflows.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="primary-btn">
              Hire Me
            </a>
            <a href="#toolkit" className="secondary-btn">
              View Toolkit
            </a>
          </div>

          <div className="mini-stats">
            <div>
              <strong>Web Apps</strong>
              <span>Design + development</span>
            </div>
            <div>
              <strong>APIs</strong>
              <span>Clean backend logic</span>
            </div>
            <div>
              <strong>UX</strong>
              <span>Conversion-focused</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-card">
            <img src={amanImage} alt="Aman Kumar Pandey" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
