import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./contact.css";

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_n4udyb4",   // from EmailJS
        "template_sdw5y9z",  // from EmailJS
        form.current,
        "pKx-b8h2QiNN6p7mO"    // from EmailJS
      )
      .then(
        () => {
          setStatus("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          setStatus("❌ Failed to send message. Try again.");
          console.error(error.text);
        }
      );
  };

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

          <p onClick={() => {
            document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
          }}>CONTACT</p>
        </div>
      </div>
      <section id="contact" className="contact-section">
        <div className="contact-left">
          <h2>Let’s Connect</h2>
          <p>I’m open to collaboration, freelance projects, and full-time opportunities. Feel free to drop a message 🚀</p>
          <div className="socials">
            <a
              href="https://github.com/Vamshi-krishna-r-04"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/vamshi-krishna-r-143102298/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/vamshi_krishna.r/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>


        </div>

        <div className="contact-right">
          <div className="form-card">
            <h3>Send a Message</h3>
            <form ref={form} onSubmit={sendEmail}>
              <div className="form">
                <input type="text" name="from_name" placeholder="Your Name" required />
                <input type="email" name="reply_to" placeholder="Your Email" required />
                <textarea name="message" placeholder="Your Message" rows="5" required></textarea></div>
              <button type="submit">Send ✉️</button>
            </form>

            <p className="status-message">{status}</p>
          </div>
        </div>

        <div className="contact-footer">
          <p>© {new Date().getFullYear()} Vamshi Krishna R. All rights reserved.</p>
        </div>
      </section>
    </div>
  );
}

export default Contact;
