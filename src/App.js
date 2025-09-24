
import Home from "./home";
import About from "./about";
import Skill from "./skill";
import Experience from "./experience";
import Project from "./project";
import Contact from "./contact";
import "./App.css";
import "./home.css";
import "./about.css";
import "./skill.css";
import "./experience.css";
import "./project.css";
import "./contact.css";
document.addEventListener("mousemove", (e) => {
  const cursor = document.querySelector(".cursor");
  cursor.style.top = e.clientY + "px";
  cursor.style.left = e.clientX + "px";
});

function App() {
  return (
    <div className="App">
      <div className="cursor">

      </div>
      <div className="overlay"></div>
      <div className="stars"></div>



      <section id="home" className="section">
        <Home />
      </section>


      <section id="about" className="section">
        <About />
      </section>

      <section id="skill" className="section">
        <Skill />
      </section>


      <section id="experience" className="section">
        <Experience />
      </section>


      <section id="project" className="section">
        <Project />
      </section>


      <section id="contact" className="section">
        <Contact />
      </section>

    </div>
  );
}

export default App;
