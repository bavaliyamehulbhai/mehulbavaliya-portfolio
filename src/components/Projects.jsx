import {
  FiExternalLink,
  FiGithub,
  FiArrowUpRight,
} from "react-icons/fi";

import projects from "../data/projects";

import "./Projects.css";
import Reveal from "./Reveal";
import { useTilt } from "../hooks/useTilt";

function ProjectCard({ project }) {
  const {
    ref: tiltRef,
    onMouseMove: onTiltMove,
    onMouseLeave: onTiltLeave,
  } = useTilt({ max: 6, scale: 1.015, glare: true });

  return (
    <article
      className="project-card"
      ref={tiltRef}
      onMouseMove={onTiltMove}
      onMouseLeave={onTiltLeave}
    >
      <div className="project-card-glare"></div>

      <div className="project-image">

        <img
          src={project.image}
          alt={`${project.title} project preview`}
          className="project-preview"
        />

        <div className="project-overlay">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title}`}
          >
            <FiExternalLink />
          </a>
        </div>

      </div>

      <div className="project-content">

        <div className="project-title-row">

          <div>
            {project.featured && (
              <span className="featured-badge">
                Featured
              </span>
            )}
            <h3>{project.title}</h3>
          </div>

          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
          >
            <FiExternalLink />
          </a>

        </div>

        <div className="project-tech">

          {project.tech.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}

        </div>

        <p>
          {project.description}
        </p>

        <div className="project-links">

          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
          >
            Live Demo
            <FiExternalLink />
          </a>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub />
              GitHub
            </a>
          )}

        </div>

      </div>

    </article>
  );
}

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="container">

        <div className="section-header projects-header">

          <div>
            <div className="section-label">
              Featured Projects
            </div>

            <h2 className="section-title">
              Things I've built
            </h2>

            <p className="section-description">
              A selection of projects I've built using modern
              technologies and real-world development practices.
            </p>
          </div>

          <a
            href="https://github.com/bavaliyamehulbhai"
            target="_blank"
            rel="noreferrer"
            className="all-projects-btn"
          >
            View All Projects
            <FiArrowUpRight />
          </a>

        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={index * 0.15}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;