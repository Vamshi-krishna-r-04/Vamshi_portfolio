import React from "react";
function Experience() {
  const experiences = [
    {
      role: "Full Stack Development - Intern",
      company: "1990 Minds",
      duration: "Sep 2024 - jan 2025",
      description:
        "Worked as a developer intern at a company supporting brand growth through web design and marketing, gaining hands-on experience in frontend development, creativity, design, and communication.",
      icon: "💻",
      certificate: "/1990 Minds - Internship certificate.pdf",

    },
    {
      role: "Training",
      company: "InBiot Pvt Ltd – Microsoft Azure (AZ-900)",
      duration: "Nov 2023 - Jan 2024",
      description:
        "Worked at a company specializing in cloud solutions and Microsoft Azure technologies, gaining expertise in managing cloud services, setting up virtual machines, and integrating Azure services with applications using best practices.",
      icon: "🚀",
      certificate: "/Microsoft Azure (AZ-900) Certificate.jpeg",
      

    },
    {
      role: "Portfolio Develop",
      company: "Self Employed",
      description:
        "Created modern portfolio websites and landing pages with animations and seamless UX for multiple clients.",
      icon: "🎨",
    },
  ];

  return (

    <div>

      <div className="stars">
      </div>
      <title>Vamshi Krishna R</title>
      <div className="navbar">
        <div className="vamshilogo" onClick={() => window.location.reload()}
        >
          VAMSHI KRISHNA R
        </div>


        <div className="nav">
          <p onClick={() => {
            document.getElementById("home").scrollIntoView({ behavior: "smooth" });
          }}>HOME</p>
          <p onClick={() => {
            document.getElementById("about").scrollIntoView({ behavior: "smooth" });
          }}>ABOUT</p>
          <p onClick={() => {
            document.getElementById("skill").scrollIntoView({ behavior: "smooth" });
          }}>SKILLS</p>
          <p onClick={() => {
            document.getElementById("experience").scrollIntoView({ behavior: "smooth" });
          }}>EXPERIENCE</p>
          <p>PROJECT</p>

          <p>CONTACT</p>
        </div>
      </div>
      <div className="experience-content">
        <section className="experience-section" id="experience">
          <h2 className="section_title">Experience</h2>

          <div className="timeline">
            {experiences.map((exp, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-dot"></div>
                <div className="timeline-card">
                  <div className="icon">{exp.icon}</div>
                  <h3>{exp.role}</h3>
                  <span className="company">{exp.company}</span>
                  <span className="duration">{exp.duration}</span>
                  <p>{exp.description}</p>

                  {exp.certificate && (
                    <a
                      href={exp.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="certificate-link"
                    >
                      View Certificate
                    </a>
                  )}

                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Experience;