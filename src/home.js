// Welcome.js
import React from "react";


function Home() {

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

      <div className="home">
        <div className="homecontentone">
          <h1 className="port_one">FRONT END DEVELOPER & </h1>
          <div className="portfolio">
            <h1 className="port">FULL STACK DEVELOPER</h1>

          </div>
        </div>
        <div className="portcontent">
          <p>
            Passionate about coding and design,
            I aspire to grow as a Front-End Developer
            while advancing into Full Stack development.
            I love creating interactive, functional,
            and visually compelling web applications
          </p>
          <blockquote className="quote">
            “Always learning, always building.”
          </blockquote>


        </div>


      </div>
      <div className="resume">
        <a href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="resumebutton">Download Resume</a>


      </div>
    </div>


  );
}

export default Home;
