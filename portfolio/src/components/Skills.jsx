import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaJs, FaPython, FaJava, FaDatabase, FaGitAlt, FaCode } from 'react-icons/fa';

const skills = [
  { name: 'React', icon: <FaReact color="#38bdf8" /> },
  { name: 'JavaScript', icon: <FaJs color="#facc15" /> },
  { name: 'Node.js', icon: <FaNodeJs color="#4ade80" /> },
  { name: 'HTML5', icon: <FaHtml5 color="#fb923c" /> },
  { name: 'CSS3', icon: <FaCss3Alt color="#60a5fa" /> },
  { name: 'Python', icon: <FaPython color="#38bdf8" /> },
  { name: 'C / C++', icon: <FaCode color="#818cf8" /> },
  { name: 'Java', icon: <FaJava color="#f87171" /> },
  { name: 'SQL / MySQL', icon: <FaDatabase color="#34d399" /> },
  { name: 'Git & GitHub', icon: <FaGitAlt color="#fb7185" /> }
];

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '4rem 8%', maxWidth: '1100px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '2.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>
        Tech <span style={{ color: '#38bdf8' }}>Skills</span>
      </h2>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
        Languages, frameworks, and tools I work with.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '1.2rem'
      }}>
        {skills.map((skill, index) => (
          <div key={index} style={{
            backgroundColor: '#1e293b',
            padding: '1.2rem',
            borderRadius: '10px',
            border: '1px solid #334155',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontWeight: '600',
            fontSize: '1rem'
          }}>
            <span style={{ fontSize: '1.6rem', display: 'flex' }}>{skill.icon}</span>
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
