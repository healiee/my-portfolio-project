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
    <section id="projects" className="section-container">
      <h2 className="section-title">
        Featured <span style={{ color: '#38bdf8' }}>Projects</span>
      </h2>
      <p className="section-subtitle">
        Live repositories fetched automatically from my GitHub—click Live Demo to try them out.
      </p>

      {loading ? (
        <p style={{ color: '#38bdf8' }}>Loading projects from GitHub...</p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.8rem'
        }}>
          {projects.map((project) => (
            <div key={project.id} className="glass-card" style={{
              padding: '1.8rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.9rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#f8fafc' }}>
                    {project.title}
                  </h3>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#94a3b8', fontSize: '0.85rem' }}>
                    <FaStar color="#facc15" /> {project.stars}
                  </span>
                </div>

                <p style={{ color: '#cbd5e1', fontSize: '0.95rem', marginBottom: '1.6rem' }}>
                  {project.description}
                </p>
              </div>

              <div>
                <div style={{ marginBottom: '1.2rem' }}>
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
                </div>

                {/* Action Buttons: GitHub Code + Optional Live Demo */}
                <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '0.5rem 0.95rem',
                      borderRadius: '8px',
                      border: '1px solid rgba(148, 163, 184, 0.25)',
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      color: '#cbd5e1'
                    }}
                  >
                    <FaGithub /> Code
                  </a>

                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '0.5rem 0.95rem',
                        borderRadius: '8px',
                        backgroundColor: 'rgba(56, 189, 248, 0.15)',
                        border: '1px solid rgba(56, 189, 248, 0.4)',
                        fontSize: '0.85rem',
                        fontWeight: '600',
                        color: '#38bdf8'
                      }}
                    >
                      <FaExternalLinkAlt size={12} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
