const skills = [
  ["devicon-html5-plain html", "HTML5", "Structure"],
  ["devicon-css3-plain css3", "CSS3", "Styling"],
  ["devicon-javascript-plain javascript", "JavaScript", "Logic"],
  ["devicon-react-original react", "React.js", "Frontend"],
  ["devicon-bootstrap-plain bootstrap", "Bootstrap", "UI kit"],
  ["devicon-python-plain python", "Python", "Language"],
  ["devicon-django-plain django", "Django", "Backend"],
  ["devicon-cplusplus-plain cplusplus", "C++", "Systems"],
  ["devicon-postgresql-plain postgresql", "PostgreSQL", "Database"],
  ["devicon-git-plain git", "Git", "Versioning"],
  ["devicon-github-plain github", "GitHub", "Collaboration"],
  ["devicon-figma-plain figma", "Figma", "Design"],
];

function Toolkit() {
  return (
    <section id="toolkit" className="toolkit-section">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <span className="section-index">02</span>
            <span className="section-label">Toolkit</span>
          </div>
          <h2>The stack behind<br />the work.</h2>
        </div>

        <div className="skills-grid">
          {skills.map((item, index) => (
            <div key={index} className="skill-card">
              <i className={item[0]} aria-hidden="true"></i>
              <div>
                <strong>{item[1]}</strong>
                <span>{item[2]}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Toolkit;
