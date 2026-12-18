import {
  FiCode,
  FiMonitor,
  FiServer,
  FiDatabase,
  FiTool,
  FiCloud,
} from "react-icons/fi";

import skills from "../data/skills";

import "./Skills.css";
import Reveal from "./Reveal";

const icons = {
  Languages: <FiCode />,
  Frontend: <FiMonitor />,
  Backend: <FiServer />,
  Database: <FiDatabase />,
  "Tools & Platforms": <FiTool />,
  "Deployment & Services": <FiCloud />,
};

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">

        <div className="section-header">
          <div className="section-label">
            Skills & Technologies
          </div>

          <h2 className="section-title">
            My technical toolkit
          </h2>

          <p className="section-description">
            Technologies and tools I use to design, develop,
            deploy, and maintain modern web applications.
          </p>
        </div>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <Reveal
              key={skill.category}
              delay={index * 0.15}
            >
              <div
                className="skill-card"
              >

              <div className="skill-card-header">

                <div className="skill-icon">
                  {icons[skill.category]}
                </div>

                <h3>{skill.category}</h3>

              </div>

              <div className="skill-list">

                {skill.items.map((item) => (
                  <span
                    className="skill-tag"
                    key={item}
                  >
                    {item}
                  </span>
                ))}

              </div>

              </div>
            </Reveal>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;