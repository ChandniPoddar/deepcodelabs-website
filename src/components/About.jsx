import "./About.css";

export default function About() {
  return (
    <section className="about" id="About_section">
      <div className="about-container">
        {/* CONTENT */}
        <div className="about-content">
          <span className="about-pill">About Us</span>

          <h2 className="about-title">
            Engineering digital products <br />
            <span>built to scale</span>
          </h2>

          <p className="about-intro">
            <strong>Aonix VM technologies</strong> is a modern software studio
            focused on building fast, secure, and scalable web products for
            startups and growing businesses.
          </p>

          <p className="about-desc">
            We partner closely with our clients to design systems that are clean
            under the hood, reliable in production, and flexible enough to grow
            long-term.
          </p>

          <div className="about-values">
            <div className="value-card">
              <h4>Vision</h4>
              <p>
                To be a trusted technology partner delivering impactful digital
                solutions across industries.
              </p>
            </div>

            <div className="value-card">
              <h4>Mission</h4>
              <ul>
                <li>Build scalable & secure platforms</li>
                <li>Ship clean, maintainable code</li>
                <li>Enable digital growth</li>
              </ul>
            </div>
          </div>
        </div>

        {/* OFFERINGS */}
        <div className="about-panel">
          <h3>Core Capabilities</h3>

          <div className="capability-grid">
            <div className="capability">Website Development</div>
            <div className="capability">Landing Pages & Portfolios</div>
            <div className="capability">E-Commerce Solutions</div>
            <div className="capability">Web Apps & Dashboards</div>
            <div className="capability">Backend APIs</div>
            <div className="capability">Ongoing Support</div>
          </div>

          <div className="about-future">
            <span>Next Focus Areas</span>
            <div className="future-badges">
              <span>Mobile Apps</span>
              <span>Cloud & DevOps</span>
              <span>SaaS Platforms</span>
              <span>AI Tools</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
