import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    comments: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      form.subject || "Portfolio inquiry from website"
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.comments}`
    );

    window.location.href = `mailto:ap5766708@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-copy">
          <span className="section-label">Contact</span>
          <h2>Let&apos;s build something meaningful together.</h2>
          <p>
            Whether you need a product landing page, a full-stack app, or a design
            partner for your next digital launch, I&apos;d love to hear about it.
          </p>

          <div className="contact-points">
            <a href="mailto:ap5766708@gmail.com">ap5766708@gmail.com</a>
            <span>Bikramganj, Bihar</span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="input-row">
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
            />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
            />
          </div>

          <input
            name="subject"
            type="text"
            value={form.subject}
            onChange={handleChange}
            placeholder="Subject"
          />

          <textarea
            name="comments"
            value={form.comments}
            onChange={handleChange}
            rows="5"
            placeholder="Tell me about your project..."
            required
          ></textarea>

          <button type="submit" className="primary-btn submit-btn">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
