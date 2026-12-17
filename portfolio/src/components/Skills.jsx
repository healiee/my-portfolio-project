import {
  FaReact,
  FaJsSquare,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaPython,
  FaJava,
  FaDatabase,
  FaGitAlt,
  FaCode
} from 'react-icons/fa';

export default function Skills() {
  const skills = [
    { name: 'React', icon: <FaReact color="#38bdf8" /> },
    { name: 'JavaScript', icon: <FaJsSquare color="#facc15" /> },
    { name: 'Node.js', icon: <FaNodeJs color="#4ade80" /> },
    { name: 'HTML5', icon: <FaHtml5 color="#fb923c" /> },
    { name: 'CSS3', icon: <FaCss3Alt color="#60a5fa" /> },
    { name: 'Python', icon: <FaPython color="#fde047" /> },
    { name: 'C / C++', icon: <FaCode color="#94a3b8" /> },
    { name: 'Java', icon: <FaJava color="#f87171" /> },
    { name: 'SQL / MySQL', icon: <FaDatabase color="#38bdf8" /> },
    { name: 'Git & GitHub', icon: <FaGitAlt color="#fb7185" /> }
  ];

  return (
    <section id="skills" className="section-container">
      <h2 className="section-title">
        Tech <span style={{ color: '#38bdf8' }}>Skills</span>
      </h2>
      <p className="section-subtitle">
        Languages, frameworks, and tools I work with.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '1.2rem'
        }}
      >
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="glass-card"
            style={{
              padding: '1.2rem 1.4rem',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '1.05rem',
              fontWeight: '600'
            }}
          >
            <span style={{ fontSize: '1.6rem', display: 'flex' }}>
              {skill.icon}
            </span>
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
