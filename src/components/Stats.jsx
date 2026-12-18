import {
  FiCode,
  FiAward,
  FiBookOpen,
  FiZap,
} from "react-icons/fi";

import "./Stats.css";

const stats = [
  {
    icon: <FiCode />,
    value: "8+",
    label: "Projects Completed",
  },
  {
    icon: <FiCode />,
    value: "500+",
    label: "DSA Problems Solved",
  },
  {
    icon: <FiBookOpen />,
    value: "1+",
    label: "Years of Learning",
  },
  {
    icon: <FiAward />,
    value: "Strong",
    label: "Problem Solver",
  },
];

function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-container">
        {stats.map((stat, index) => (
          <div className="stat-item" key={index}>
            <div className="stat-icon">
              {stat.icon}
            </div>

            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;