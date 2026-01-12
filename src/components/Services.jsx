import { Icon } from "@iconify/react";
import "./Services.css";

export default function Services() {
  const whatsappLink =
    "https://wa.me/919815582690?text=Hi%20I%20am%20interested%20in%20your%20services";

  const services = [
    {
      title: "Website Development",
      icon: "mdi:web",
      desc: "Fast, responsive, and SEO-optimized websites built with modern stacks."
    },
    {
      title: "Landing Pages & Portfolios",
      icon: "mdi:target",
      desc: "Conversion-focused landing pages and polished personal portfolios."
    },
    {
      title: "E-Commerce Solutions",
      icon: "mdi:cart-outline",
      desc: "Secure, scalable online stores with seamless payment integration."
    },
    {
      title: "Web Applications",
      icon: "mdi:view-dashboard-outline",
      desc: "Custom dashboards, admin panels, and full-scale web platforms."
    },
    {
      title: "Backend APIs",
      icon: "mdi:lock-outline",
      desc: "Robust APIs, authentication systems, and database architecture."
    },
    {
      title: "Maintenance & Support",
      icon: "mdi:tools",
      desc: "Ongoing monitoring, updates, performance tuning, and support."
    }
  ];

  return (
    <section className="services" id="services_section">
      <div className="services-container">

        {/* HEADER */}
        <div className="services-header">
          <span className="services-pill">Our Services</span>
          <h2>
            Solutions designed for <span>growth & scale</span>
          </h2>
          <p>
            We help businesses design, build, and scale digital products that
            perform reliably in real-world environments.
          </p>
        </div>

        {/* GRID */}
        <div className="services-grid">
          {services.map((item, index) => (
            <a
              key={index}
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="service-card"
            >
              <div className="service-icon">
                <Icon icon={item.icon} />
              </div>

              <h3>{item.title}</h3>
              <p>{item.desc}</p>

              <span className="service-cta">
                Chat on WhatsApp →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
