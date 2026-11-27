
import { useState } from "react";

function Contact() {

  // Stores the information entered in the form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Stores the confirmation message
  const [submitted, setSubmitted] = useState(false);

  // Updates the corresponding field
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setSubmitted(false);
  }

  // Handles form submission
  function handleSubmit(event) {
    event.preventDefault();

    setSubmitted(true);

    // Clears the form after submission
    setFormData({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <div className="contact-page">

      {/* Page introduction */}
      <section className="contact-intro">
        <p className="section-label">GET IN TOUCH</p>
        <h1>Contact Me</h1>

        <p>
          Have a question, an idea, or an opportunity?
          Feel free to get in touch. I would be happy
          to connect with you.
        </p>
      </section>

      <div className="contact-container">

        {/* Contact information */}
        <section className="contact-info">
          <h2>Let's Connect</h2>

          <p>
            You can contact me through email or connect
            with me on professional platforms.
          </p>

          <div className="contact-item">
            <h3>Email</h3>
            <a href="mailto:aron.ar.data@gmail.com">
              aron.ar.data@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <h3>LinkedIn</h3>
            <a
              href="https://www.linkedin.com/in/aron-arias-rado"
              target="_blank"
              rel="noreferrer"
            >
              View my LinkedIn profile
            </a>
          </div>

          <div className="contact-item">
            <h3>GitHub</h3>
            <a
              href="https://github.com/aron-ar"
              target="_blank"
              rel="noreferrer"
            >
              View my GitHub profile
            </a>
          </div>
        </section>

        {/* Contact form */}
        <section className="contact-form-section">
          <h2>Send Me a Message</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="name">Name</label>

              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>

              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>

              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message..."
                rows="5"
                required
              />
            </div>

            <button type="submit" className="contact-button">
              Send Message
            </button>

            {submitted && (
              <p className="success-message">
                Thank you! Your form has been submitted.
              </p>
            )}

          </form>
        </section>

      </div>
    </div>
  );
}

export default Contact;
