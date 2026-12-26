function About() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <span className="section-index">01</span>
            <span className="section-label">About me</span>
          </div>
          <h2>
            A developer who thinks
            <br />beyond the screen.
          </h2>
        </div>

        <div className="about-grid">
          <article className="about-story">
            <span className="about-kicker">Hello, I&apos;m Aman</span>
            <p className="about-lead">
              I build digital experiences that feel clear, purposeful,
              and genuinely useful.
            </p>
            <p>
              I&apos;m a Computer Science engineer focused on full-stack web
              development. My work brings together thoughtful interfaces,
              reliable backend systems, and the practical details that turn
              an idea into a product people can confidently use.
            </p>
          </article>

          <div className="about-details">
            <div className="about-detail-card">
              <span>01 / Profile</span>
              <dl>
                <div>
                  <dt>Location</dt>
                  <dd>Bikramganj, Bihar</dd>
                </div>
                <div>
                  <dt>Education</dt>
                  <dd>B.E. Computer Science</dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>English, Hindi</dd>
                </div>
              </dl>
            </div>

            <div className="about-focus-card">
              <span>02 / Core focus</span>
              <strong>Web apps,<br />built end to end.</strong>
              <div className="focus-tags">
                <span>Frontend</span>
                <span>Backend</span>
                <span>UX thinking</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
