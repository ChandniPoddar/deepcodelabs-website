import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* BRAND */}
        <div className="footer-brand">
          <h3>Aonix VM technologies</h3>
          <p>
            We build modern, scalable, and reliable digital products that help
            businesses grow faster and smarter.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home_section">Home</a></li>
            <li><a href="#about_section">About</a></li>
            <li><a href="#services_section">Services</a></li>
            <li><a href="#contactus_section">Contact</a></li>
          </ul>
        </div>

        {/* SERVICES */}
        <div className="footer-links">
          <h4>Services</h4>
          <ul>
            <li>Website Development</li>
            <li>Web Applications</li>
            <li>E-Commerce Solutions</li>
            <li>Backend APIs</li>
            <li>Maintenance & Support</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>Email: <span>aonixvmtech@gmail.com</span></p>
          <p>Location: <span>India</span></p>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Aonix VM technologies. All rights reserved.</p>
      </div>
    </footer>
  );
}
