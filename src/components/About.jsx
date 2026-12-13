function About() {
  return (
    <section id="about" className="about-section">
      <div className="container about-grid">
        <div className="about-card accent-panel">
          <span className="section-label">About me</span>
          <h2>Creative problem-solver with a strong software foundation.</h2>
          <p>
            I enjoy turning ideas into intuitive, reliable digital products. My
            work blends clean code, thoughtful UI, and practical product thinking
            so projects don&apos;t just look good but also perform well.
          </p>
          <p>
            I&apos;m passionate about building experiences that are accessible,
            responsive, and easy for users to trust and enjoy.
          </p>
        </div>

        <div className="about-card details-panel">
          <div className="info-row">
            <span className="info-label">Location</span>
            <strong>Bikramganj, Bihar</strong>
          </div>
          <div className="info-row">
            <span className="info-label">Education</span>
            <strong>B.E. in Computer Science</strong>
          </div>
          <div className="info-row">
            <span className="info-label">Languages</span>
            <strong>English, Hindi</strong>
          </div>
          <div className="info-row">
            <span className="info-label">Interests</span>
            <strong>Travel, food, technology, product design</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
