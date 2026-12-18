import {
  FiBriefcase,
  FiBookOpen,
  FiAward,
  FiCalendar,
} from "react-icons/fi";

import "./Experience.css";
import Reveal from "./Reveal";

const experience = [
  {
    type: "Experience",
    icon: <FiBriefcase />,
    title: "Full Stack Developer Intern",
    company: "Data Vidwan",
    period: "Internship",
    description:
      "Worked on web development tasks and gained practical experience in frontend and backend application development.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
];

const education = [
  {
    type: "Education",
    icon: <FiBookOpen />,
    title: "Bachelor of Technology — Information Technology",
    company: "Gandhinagar University",
    period: "2023 — 2027",
    description:
      "Currently pursuing B.Tech in Information Technology with a focus on software development, web technologies, and problem solving.",
  },
];

const achievements = [
  {
    icon: <FiAward />,
    title: "Data Structures & Algorithms",
    description:
      "Actively practicing DSA and competitive programming concepts using Java.",
  },
  {
    icon: <FiAward />,
    title: "Full Stack Development",
    description:
      "Built multiple full-stack applications using the MERN stack.",
  },
  {
    icon: <FiAward />,
    title: "Project-Based Learning",
    description:
      "Developed real-world applications involving authentication, APIs, databases, deployment, and third-party integrations.",
  },
];

function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container">

        <div className="section-header">
          <div className="section-label">
            Journey
          </div>

          <h2 className="section-title">
            Experience & Education
          </h2>

          <p className="section-description">
            My learning journey, practical experience, and
            continuous growth as a software developer.
          </p>
        </div>

        <div className="experience-grid">

          <div className="timeline">

            <h3 className="timeline-heading">
              Experience
            </h3>

            {experience.map((item, index) => (
              <Reveal
                key={index}
                direction="left"
                delay={index * 0.1}
              >
                <div className="timeline-item">

                <div className="timeline-icon">
                  {item.icon}
                </div>

                <div className="timeline-content">

                  <div className="timeline-top">
                    <span className="timeline-type">
                      {item.type}
                    </span>

                    <span className="timeline-date">
                      <FiCalendar />
                      {item.period}
                    </span>
                  </div>

                  <h4>{item.title}</h4>

                  <h5>{item.company}</h5>

                  <p>{item.description}</p>

                  {item.technologies && (
                    <div className="timeline-tags">
                      {item.technologies.map((technology) => (
                        <span key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}

                </div>

              </div>
              </Reveal>
            ))}

          </div>

          <div className="timeline">

            <h3 className="timeline-heading">
              Education
            </h3>

            {education.map((item, index) => (
              <Reveal
                key={index}
                direction="right"
                delay={index * 0.1}
              >
                <div className="timeline-item">

                <div className="timeline-icon">
                  {item.icon}
                </div>

                <div className="timeline-content">

                  <div className="timeline-top">
                    <span className="timeline-type">
                      {item.type}
                    </span>

                    <span className="timeline-date">
                      <FiCalendar />
                      {item.period}
                    </span>
                  </div>

                  <h4>{item.title}</h4>

                  <h5>{item.company}</h5>

                  <p>{item.description}</p>

                </div>

              </div>
              </Reveal>
            ))}

          </div>

        </div>

        <div className="achievements">

          <div className="achievements-header">
            <div className="section-label">
              Highlights
            </div>

            <h3>
              What I bring to the table
            </h3>
          </div>

          <div className="achievement-grid">

            {achievements.map((item, index) => (
              <div
                className="achievement-card"
                key={index}
              >
                <div className="achievement-icon">
                  {item.icon}
                </div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;