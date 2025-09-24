// import React from 'react'

// function about() {
//   return (
//     <div>
//         <div className=''>

//         </div>
//     </div>
//   )
// }

// export default about


function About() {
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
      <div className="about">
        <h1 className="heading">ABOUT ME</h1>
        <div className="about_content">
          <div className="about_leftside">
            <div>
              <p className="about_contenthead">Hello! My name is </p>
              <p className="krishna">Vamshi Krishna R </p>
            </div>
            <div className="about_contentpara">
              {/* <p>I am a self-taught programmer with a passion for learning and exploring new technologies. I have a strong background in FrontEnd Development and improving full-stack development and am always eager to expand my skillset and take on new challenges. </p> */}
              <p> I am a self-taught programmer with a passion for learning and exploring new technologies.
                I have a strong background in <b>Front End Development</b> and improving <b>full-stack development</b>,
                and I am always eager to expand my skillset and take on new challenges.
                I         specialize in <b>React, JavaScript, and modern web technologies</b>, with growing expertise in
                <b> Node.js and MongoDB</b>. I believe in writing clean, maintainable code and enjoy collaborating
                with others to bring ideas to life. My goal is to become a well-rounded <b>full-stack developer</b>,
                contributing to impactful projects while staying up to date with the latest industry trends. </p>
              {/* <p>I am a self-taught programmer passionate about building 
modern web applications. With expertise in 
React, JavaScript, Node.js, and MongoDB, I enjoy 
creating impactful solutions and tackling 
real-world challenges.

My goal is to become a well-rounded developer while 
contributing to projects that make a difference.
</p> */}
            </div>
          </div>
          <div className="image_about">
            <img src="/20250512_162728.jpg" alt=""></img>
          </div>

        </div>

      </div></div>
  );
}

export default About;
