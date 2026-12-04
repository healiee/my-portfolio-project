import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projectList = [
  {
    title: 'Full-Stack Portfolio',
    description: 'A personal portfolio built with React and a Node.js backend.',
    tech: ['React', 'Node.js', 'CSS'],
    github: 'https://github.com',
    live: '#'
  },
  {
    title: 'Study & Task Tracker',
    description: 'A clean web app to organize daily coding tasks and college notes.',
    tech: ['JavaScript', 'React'],
    github: 'https://github.com',
    live: '#'
  },
  {
    title: 'Mini Storefront UI',
    description: 'A responsive product page with clean cards and layout.',
    tech: ['HTML', 'CSS', 'React'],
    github: 'https://github.com',
    live: '#'
  }
];

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '5rem 8%', maxWidth: '1100px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '2.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>
        Featured <span style={{ color: '#38bdf8' }}>Projects</span>
      </h2>
      <p style={{ color: '#94a3b8', marginBottom: '2.5rem' }}>
        Some things I’ve built while learning web development.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.8rem'
      }}>
        {projectList.map((project, index) => (
          <div key={index} style={{
            backgroundColor: '#1e293b',
            padding: '1.8rem',
            borderRadius: '12px',
            border: '1px solid #334155',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{project.title}</h3>
                <div style={{ display: 'flex', gap: '12px', color: '#94a3b8' }}>
                  <a href={project.github} target="_blank" rel="noreferrer"><FaGithub /></a>
                  <a href={project.live} target="_blank" rel="noreferrer"><FaExternalLinkAlt /></a>
                </div>
              </div>
              <p style={{ color: '#cbd5e1', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                {project.description}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.tech.map((item, i) => (
                <span key={i} style={{
                  backgroundColor: 'rgba(56, 189, 248, 0.12)',
                  color: '#38bdf8',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '0.8rem',
                  fontWeight: '600'
                }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
