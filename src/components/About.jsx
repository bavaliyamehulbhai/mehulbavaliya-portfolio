import {
  FiCheckCircle,
  FiMapPin,
  FiBriefcase,
} from "react-icons/fi";

import profile from "../data/profile";
import "./About.css";
import Reveal from "./Reveal";

function About() {
  return (
    <section className="about section" id="about">
      <div className="container">

        <div className="about-grid">

          <Reveal direction="left">
            <div className="about-image-wrapper">

            <div className="about-image-box">
              <img
                src="/Profile.jpg"
                alt="Mehul Bavaliya"
              />
            </div>

            <div className="about-experience-card">
              <strong>IT</strong>
              <span>Student & Developer</span>
            </div>

            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="about-content">

            <div className="section-label">
              About Me
            </div>

            <h2 className="section-title">
              Building with curiosity,
              <br />
              solving with code.
            </h2>

            <p>
              I'm Mehul Bavaliya, a Full Stack Developer focused
              on building modern, scalable, and user-friendly
              web applications.
            </p>

            <p>
              I enjoy working across the MERN stack while
              continuously improving my problem-solving skills
              through Data Structures and Algorithms.
            </p>

            <div className="about-info">

              <div className="about-info-item">
                <FiMapPin />
                <span>{profile.location}</span>
              </div>

              <div className="about-info-item">
                <FiBriefcase />
                <span>{profile.role}</span>
              </div>

            </div>

            <div className="about-points">

              <div>
                <FiCheckCircle />
                <span>MERN Stack Development</span>
              </div>

              <div>
                <FiCheckCircle />
                <span>REST API Development</span>
              </div>

              <div>
                <FiCheckCircle />
                <span>Problem Solving & DSA</span>
              </div>

              <div>
                <FiCheckCircle />
                <span>Responsive Web Applications</span>
              </div>

            </div>

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}

export default About;