import { useState } from "react";
import { Icon } from "@iconify/react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ show: false, type: "success", msg: "" });

  const showToast = (type, msg) => {
    setToast({ show: true, type, msg });
    setTimeout(() => setToast({ show: false, type, msg: "" }), 4000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const subject = form.subject.value;
    const message = form.message.value;

    emailjs
      .send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          from_name: name,
          from_email: email,
          subject,
          message,
        },
        "YOUR_PUBLIC_KEY"
      )
      .then(() => {
        showToast("success", "Message sent successfully 🚀");
        form.reset();
      })
      .catch(() => {
        showToast("error", "Failed to send message ❌");
      })
      .finally(() => setLoading(false));
  };

  return (
    <section id="contactus_section" className="contact">
      <div className="contact-container">

        {/* TOAST */}
        {toast.show && (
          <div className={`toast ${toast.type}`}>
            <Icon
              icon={
                toast.type === "success"
                  ? "mdi:check-circle"
                  : "mdi:alert-circle"
              }
            />
            {toast.msg}
          </div>
        )}

        {/* HEADER */}
        <div className="contact-header">
          <span className="contact-pill">Contact Us</span>
          <h2>
            Let’s build something <span>great together</span>
          </h2>
          <p>
            Have an idea or a project in mind? Fill out the form and we’ll
            connect with you shortly.
          </p>
        </div>

        <div className="contact-content">

          {/* LEFT INFO */}
          <div className="contact-info">
            <div className="info-card">
              <h4>Email</h4>
              <p>poddarchandni5@gmail.com</p>
            </div>

            <div className="info-card">
              <h4>Phone</h4>
              <p>+91 98155 82690</p>
            </div>

            <div className="info-card">
              <h4>Location</h4>
              <p>India • Working Worldwide</p>
            </div>

            <div className="info-note">
              <h3>We usually reply within 24 hours</h3>
              <p>
                Our team reviews every message carefully to understand
                your needs before responding.
              </p>
            </div>

            {/* WHATSAPP */}
            <a
              href="https://wa.me/919815582690"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn"
            >
              <Icon icon="mdi:whatsapp" />
              Chat on WhatsApp
            </a>
          </div>

          {/* FORM */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input name="name" required placeholder="Your name" />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input name="subject" required placeholder="Project inquiry" />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                rows="5"
                required
                placeholder="Tell us about your project..."
              />
            </div>

            <button type="submit" className="send-btn" disabled={loading}>
              {loading ? <span className="loader" /> : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
