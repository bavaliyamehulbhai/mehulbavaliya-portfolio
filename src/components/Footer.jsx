import {
  FiGithub,
  FiLinkedin,
  FiArrowUp,
} from "react-icons/fi";

import profile from "../data/profile";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            MB<span>.</span>
          </a>

          <p>
            Full Stack Developer building modern web
            experiences with clean and scalable code.
          </p>
        </div>

        <div className="footer-socials">

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            <FiGithub />
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <FiLinkedin />
          </a>

          <a
            href={profile.leetcode}
            target="_blank"
            rel="noreferrer"
            className="footer-leetcode"
          >
            LC
          </a>

          <a href="#home">
            <FiArrowUp />
          </a>

        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Mehul Bavaliya.
          All rights reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;