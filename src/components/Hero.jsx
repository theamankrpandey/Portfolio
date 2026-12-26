import amanImage from "../assets/image/aman.png";

function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="availability-dot" aria-hidden="true" />
            Available for freelance work
          </div>

          <h1>
            I turn ideas into
            <span> digital products.</span>
          </h1>
          <p>
            Full-stack developer from Bihar, crafting thoughtful web experiences
            with clean code, sharp interfaces, and reliable backend systems.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="primary-btn">
              Start a project <span aria-hidden="true">↗</span>
            </a>
            <a href="#projects" className="text-link">
              Explore my work <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className="hero-social">
            <span>Find me online</span>
            <a href="mailto:ap5766708@gmail.com" aria-label="Email Aman">Email</a>
            <a href="https://github.com/theamankrpandey" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-card">
            <div className="profile-number">01</div>
            <img src={amanImage} alt="Aman Kumar Pandey" />
            <div className="profile-caption">
              <div>
                <strong>Aman Kumar Pandey</strong>
                <span>Full-Stack Developer</span>
              </div>
              <div className="profile-mark" aria-hidden="true">A</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
