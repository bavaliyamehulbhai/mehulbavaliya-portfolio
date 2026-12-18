import {
  FiMail,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
} from "react-icons/fi";

import profile from "../data/profile";
import "./Contact.css";
import Reveal from "./Reveal";

function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">

        <div className="contact-wrapper">

          <Reveal direction="left">
            <div className="contact-content">

            <div className="section-label">
              Get In Touch
            </div>

            <h2 className="section-title">
              Let's build something
              <br />
              great together.
            </h2>

            <p>
              I'm open to software development opportunities,
              interesting projects, and meaningful collaborations.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="contact-email"
            >
              <FiMail />
              {profile.email}
            </a>

            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="contact-links">

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <span>
                <FiGithub />
                GitHub
              </span>
              <FiArrowUpRight />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <span>
                <FiLinkedin />
                LinkedIn
              </span>
              <FiArrowUpRight />
            </a>

            <a
              href={profile.leetcode}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <span>
                <span className="leetcode-icon">LC</span>
                LeetCode
              </span>
              <FiArrowUpRight />
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="contact-link"
            >
              <span>
                <FiMail />
                Email
              </span>
              <FiArrowUpRight />
            </a>

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
}

export default Contact;