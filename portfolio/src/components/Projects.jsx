import { useState, useEffect } from 'react';
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
fetch(`${API_URL}/api/projects`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setProjects(data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error loading projects:', err);
        setLoading(false);
      });
  }, []);

  return (
    <section id="projects" style={{ padding: '5rem 8%', maxWidth: '1100px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '2.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>
        Featured <span style={{ color: '#38bdf8' }}>Projects</span>
      </h2>
      <p style={{ color: '#94a3b8', marginBottom: '2.5rem' }}>
        Live repositories fetched automatically from my GitHub.
      </p>

      {loading ? (
        <p style={{ color: '#38bdf8' }}>Loading projects from GitHub...</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.8rem'
        }}>
          {projects.map((project) => (
            <div key={project.id} style={{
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
                  <div style={{ display: 'flex', gap: '12px', color: '#94a3b8', fontSize: '1.1rem' }}>
                    <a href={project.github} target="_blank" rel="noreferrer" title="GitHub Repository">
                      <FaGithub />
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer" title="Live Demo">
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                </div>
                <p style={{ color: '#cbd5e1', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                  {project.description}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  backgroundColor: 'rgba(56, 189, 248, 0.12)',
                  color: '#38bdf8',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '0.8rem',
                  fontWeight: '600'
                }}>
                  {project.language}
                </span>

                <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#94a3b8', fontSize: '0.85rem' }}>
                  <FaStar color="#facc15" /> {project.stars}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}