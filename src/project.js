import React from "react";
import "./project.css"; 

function Projects() {
  const projects = [
    {
            title: "Employee Payslip",
      description: "Created a comprehensive Employee Management Tool to streamline HR processes by automating recordkeeping, payroll, and task management with user-friendly functionality for both employees and admins.",
      tech: ["React", "Node.js", "HTML", "CSS", "Javascript"],
      github: "https://github.com/Vamshi-krishna-r-04/employee-payslip",
      // demo: "https://ecommerce-demo.vercel.app",
      image: "/Screenshot (391).png",
      
    },
    {
      title: "Weed Detection",
      description: "Designed and developed a weed detection robot with machine learning for automated weed removal and joystick-based field control.",
      tech: ["Arudino IDE", "Hardware Components", "python"],
      // github: "https://github.com/yourusername/weatherapp",
      // demo: "https://weatherapp.vercel.app",
      image: "/VideoCapture_20250419-134519.jpg",

     
    },
    {
      title: "Portfolio Website",
      description: "Personal portfolio built with React, showcasing skills, projects, and experience.",
      tech: ["React", "CSS", "JavaScript"],
      // github: "https://github.com/yourusername/portfolio",
      // demo: "https://yourportfolio.vercel.app",
      image: "/Screenshot (384).png",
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
          <p onClick={() => {
            document.getElementById("project").scrollIntoView({ behavior: "smooth" });
          }}>PROJECT</p>

          <p>CONTACT</p>
        </div>
      </div>
    <section className="projects-section" id="projects">
      <h2 className="section_title">PROJECTS</h2>
      <div className="projects-grid">
        {projects.map((project, i) => (
          <div className="project-card" key={i}>
            <img src={project.image} alt={project.title} className="project-image" />
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((t, index) => (
                  <span key={index} className="tech">{t}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">
                  GitHub
                </a>
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn">
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}

export default Projects;
