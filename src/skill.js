import React, { useState } from "react";
function Skill() {

  const [activeTab, setActiveTab] = useState("software"); // default is software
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
          <p>EXPERIENCE</p>
          <p>PROJECT</p>

          <p>CONTACT</p>
        </div>
      </div>


      <div>
        <section className="skill">
          <h1>MY SKILLS</h1>

          <div className="tab">
            <button className={`tab-btn ${activeTab === "software" ? "active" : ""}`}
              onClick={() => setActiveTab("software")}>💻 Software</button>
            <button className={`tab-btn ${activeTab === "hardware" ? "active" : ""}`}
              onClick={() => setActiveTab("hardware")}>🔧 Hardware</button>
            <button className={`tab-btn ${activeTab === "tools" ? "active" : ""}`}
              onClick={() => setActiveTab("tools")}>🛠 Tools</button>
          </div>
          {activeTab === "software" && (
            <div className="skill_content">
              <div className="skill_grid">
                <div className="skill_card"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg"
                  alt="React Logo" width="20" height="20" />
                  React</div>
                <div className="skill_card"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg"
                  alt="HTML5 Logo" width="20" height="20" /> HTML</div>
                <div className="skill_card" ><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg"
                  alt="JavaScript Logo" width="20" height="20" /> Javascript</div>
                <div className="skill_card"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg"
                  alt="CSS3 Logo" width="20" height="20" />
                  CSS / Tailwind</div>
                <div className="skill_card"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg"
                  alt="Node.js Logo" width="20" height="20" />
                  Node.js</div>
                <div className="skill_card"> <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg"
                  alt="GitHub Logo" width="20" height="20" />
                  GitHub</div>
                <div className="skill_card" ><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg"
                  alt="MongoDB Logo" width="20" height="20" />
                  MongoDB</div>
              </div>
            </div>
          )}

          {activeTab === "hardware" && (
            <div className="skill_content" id="hardware">
              <div className="skill_grid">
                <div className="skill_card">🔌 Arduino</div>
                <div className="skill_card">📡 ESP32</div>
                <div className="skill_card">🎛 Sensor Integration</div>
                <div className="skill_card">🔧 Circuit Prototyping</div>
              </div>

            </div>
          )}

          {activeTab === "tools" && (
            <div className="skill_content" id="tools">
              <div className="skill_grid">
                <div className="skill_card"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg" alt="Python Logo" width="20" height="20" />PYTHON</div>
                <div className="skill_card"><img src="https://static.vecteezy.com/system/resources/previews/017/396/823/non_2x/microsoft-word-mobile-apps-logo-free-png.png" alt="Microsoft Word Logo" width="20" height="20" />MS WORD
                </div>
                <div className="skill_card"><img src="https://cdn-icons-png.flaticon.com/512/732/732220.png" alt="Microsoft Excel Logo" width="20" height="20" />
                  MS EXCEL</div>
                <div className="skill_card"> <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxd0xWTXnvpyFf3T0qahB9am0KtAoLPtVjHw&s" alt="Microsoft PowerPoint Logo" width="20" height="20" /> MS Power Point
                </div>
                <div className="skill_card"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/vscode/vscode-original.svg" alt="VS Code Logo" width="20" height="20" />
                  VS CODE</div>
                <div className="skill_card"><img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/arduino/arduino-original.svg" alt="Arduino IDE Logo" width="20" height="20" />
                  Arduino IDE</div>
              </div>

            </div>
          )}
        </section>



      </div>

    </div>
  );
}

export default Skill;