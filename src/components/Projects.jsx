const projects = [
  {
    category: "Swadeshi Rasoi",
    title: "Food ordering, built end to end.",
    description:
      "A complete restaurant experience with menus, cart, reservations, reviews, and secure customer authentication.",
    tags: ["React", "Django", "REST API"],
    number: "01",
  },
  {
    category: "Personal Brand",
    title: "A portfolio with a point of view.",
    description:
      "A fast, responsive portfolio designed to communicate skills, process, and personality with clarity.",
    tags: ["React", "UI/UX", "Responsive"],
    number: "02",
  }
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <span className="section-index">03</span>
            <span className="section-label">Selected work</span>
          </div>
          <h2>Built for real people,<br />not just presentations.</h2>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-top">
                <span className="project-badge">{project.category}</span>
                <span className="project-number">{project.number}</span>
              </div>
              <div className="project-preview" aria-hidden="true">
                <div className="preview-window">
                  <div className="preview-bar">
                    <span></span><span></span><span></span>
                  </div>
                  <div className="preview-layout">
                    <div className="preview-sidebar"></div>
                    <div className="preview-page">
                      <div className="preview-line preview-line-wide"></div>
                      <div className="preview-line"></div>
                      <div className="preview-cards">
                        <i></i><i></i><i></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
              <a href="#contact" className="project-link" aria-label={`Discuss ${project.title}`}>
                Discuss project <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
