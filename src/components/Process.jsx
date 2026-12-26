const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "I begin by understanding your goals, audience, and the problem you want your product to solve.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "I create clean interfaces and clear user journeys so the experience feels effortless and memorable.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "I develop a responsive and reliable experience with flexible code and a strong frontend-backend structure.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "Once the work is ready, I help polish and deploy your product so it feels ready for real users.",
  },
];

function Process() {
  return (
    <section id="process" className="about-section">
      <div className="container">
        <div className="section-heading split-heading">
          <div>
            <span className="section-index">04</span>
            <span className="section-label">How I work</span>
          </div>
          <h2>From first thought<br />to final launch.</h2>
        </div>

        <div className="process-grid">
          {steps.map((step) => (
            <div key={step.number} className="process-card">
              <span className="process-step">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <span className="process-arrow" aria-hidden="true">↗</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Process;
