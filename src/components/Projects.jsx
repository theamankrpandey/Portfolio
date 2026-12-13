const projects = [
  {
    category: "Web App",
    title: "Business Dashboard",
    description:
      "A clean and data-rich dashboard focused on decision-making, user clarity, and faster reporting workflows for modern teams.",
    tags: ["React", "Charts", "UI/UX"],
  },
  {
    category: "Brand Site",
    title: "Portfolio Experience",
    description:
      "A personal brand landing page designed to highlight skills, storytelling, and digital credibility with a premium visual identity.",
    tags: ["Design", "Responsive", "Branding"],
  }
];

function Projects() {
  return (
    <section id="projects" className="toolkit-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">Featured work</span>
          <h2>Projects that balance style and functionality.</h2>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <span className="project-badge">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
