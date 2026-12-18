import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiArrowUpRight,
  FiDownload,
} from "react-icons/fi";

import { lazy, Suspense } from "react";

import profile from "../data/profile";
import "./Hero.css";
import Reveal from "./Reveal";
import { useTilt } from "../hooks/useTilt";

const Hero3D = lazy(() => import("./Hero3D"));

function Hero() {
  const {
    ref: tiltRef,
    onMouseMove: onTiltMove,
    onMouseLeave: onTiltLeave,
  } = useTilt({ max: 8, scale: 1.02 });

  return (
    <section className="hero" id="home">

      <div className="hero-container">

        <Reveal direction="left">
          <div className="hero-content">

          <div className="hero-badge">
            <span></span>
            FULL STACK DEVELOPER
          </div>

          <h1>
            Hi, I'm
            <br />
            <span className="text-gradient">{profile.name}</span>
          </h1>

          <p>{profile.tagline}</p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              View My Work
              <FiArrowUpRight />
            </a>

            <a
              href={profile.resume}
              className="secondary-btn"
              download
            >
              Download Resume
              <FiDownload />
            </a>

          </div>

          <div className="social-links">

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub />
              <span>GitHub</span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              <FiLinkedin />
              <span>LinkedIn</span>
            </a>

            <a href={`mailto:${profile.email}`}>
              <FiMail />
              <span>Email</span>
            </a>

            <a
              href={profile.leetcode}
              target="_blank"
              rel="noreferrer"
              className="leetcode-link"
            >
              <span className="leetcode-icon">LC</span>
              <span>LeetCode</span>
            </a>

          </div>

          </div>
        </Reveal>

        <Reveal direction="right">
          <div
            className="hero-image-container"
            ref={tiltRef}
            onMouseMove={onTiltMove}
            onMouseLeave={onTiltLeave}
          >

          <Suspense fallback={null}>
            <Hero3D />
          </Suspense>

          <div className="hero-circle"></div>

          <img
            src="/Profile.jpg"
            alt="Mehul Bavaliya"
            className="hero-image"
          />

          <div className="hero-tag hero-tag-1">
            <span>{"</>"}</span> Clean Code
          </div>
          <div className="hero-tag hero-tag-2">
            <span className="hero-tag-dot"></span> Open to Work
          </div>

          </div>
        </Reveal>

      </div>

    </section>
  );
}

export default Hero;