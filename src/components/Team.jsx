import "./Team.css";

export default function Team() {
  const team = [
    {
      name: "Chandni Poddar",
      role: "Founder & Full Stack Developer",
      bio: "Leads product architecture and builds scalable, high-performance digital products.",
      initials: "CP",
    },
    {
      name: "Rahul Sharma",
      role: "Frontend Engineer",
      bio: "Crafts modern interfaces with a focus on usability and performance.",
      initials: "RS",
    },
    {
      name: "Ananya Verma",
      role: "Backend Engineer",
      bio: "Designs secure APIs and scalable backend systems.",
      initials: "AV",
    },
    {
      name: "Karan Mehta",
      role: "UI/UX Designer",
      bio: "Designs intuitive experiences and conversion-driven interfaces.",
      initials: "KM",
    },
  ];

  return (
    <section id="team_section" className="team">
      <div className="team-container">
        {/* HEADER */}
        <div className="team-header">
          <span className="team-pill">Our Team</span>
          <h2>
            People building <span>Aonix VM technologies</span>
          </h2>
          <p>
            A small, focused team of engineers and designers passionate about
            building reliable digital products.
          </p>
        </div>

        {/* GRID */}
        <div className="team-grid">
          {team.map((member, index) => (
            <div className="team-card" key={index}>
              <div className="avatar">
                <span>{member.initials}</span>
              </div>

              <h3>{member.name}</h3>
              <h4>{member.role}</h4>
              {/* <p>{member.bio}</p> */}

              <div className="socials">
                <span>LinkedIn</span>
                <span>GitHub</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="team-cta">
          <h3>Want to collaborate?</h3>
          <p>
            We work with startups, founders, and businesses building meaningful
            digital products.
          </p>
          <button>Get in Touch</button>
        </div>
      </div>
    </section>
  );
}
