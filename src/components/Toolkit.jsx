const skills = [
  ["devicon-html5-plain html", "HTML5"],
  ["devicon-css3-plain css3", "CSS3"],
  ["devicon-javascript-plain javascript", "JavaScript"],
  ["devicon-react-original react", "React.js"],
  ["devicon-bootstrap-plain bootstrap", "Bootstrap 5"],
  ["devicon-python-plain python", "Python"],
  ["devicon-django-plain django", "Django"],
  ["devicon-cplusplus-plain cplusplus", "C++"],
  ["devicon-postgresql-plain postgresql", "PostgreSQL"],
  ["devicon-git-plain git", "Git"],
  ["devicon-github-plain github", "GitHub"],
  ["devicon-vscode-plain vscode", "VS Code"],
  ["devicon-figma-plain figma", "Figma"],
];

function Toolkit() {
  return (
    <section id="toolkit" className="toolkit-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-label">Toolkit</span>
          <h2>Tools and technologies I use.</h2>
        </div>

        <div className="skills-grid">
          {skills.map((item, index) => (
            <div key={index} className="skill-card">
              <i className={item[0]} aria-hidden="true"></i>
              <span>{item[1]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Toolkit;
