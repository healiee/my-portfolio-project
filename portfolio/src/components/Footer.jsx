import { FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid #1e293b',
      padding: '2.5rem 8%',
      marginTop: '4rem',
      textAlign: 'center',
      color: '#94a3b8'
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1.4rem', fontSize: '1.35rem', marginBottom: '1rem' }}>
        <a href={'https://github.com/healiee'} target="_blank" rel="noreferrer" title="GitHub">
          <FaGithub />
        </a>
        <a href={'https://www.linkedin.com/in/raj-samanta-/'} target="_blank" rel="noreferrer" title="LinkedIn">
          <FaLinkedin />
        </a>
        <a href={'https://www.instagram.com/shhhh_raj/'} target="_blank" rel="noreferrer" title="Instagram">
          <FaInstagram />
        </a>
        <a href={'https://x.com/Healie_777'} target="_blank" rel="noreferrer" title="Twitter / X">
          <FaTwitter />
        </a>
        <a href="mailto:rajsamanta124@gmail.com" title="Email Me">
          <FaEnvelope />
        </a>
      </div>

      <p style={{ fontSize: '0.9rem' }}>
        Designed & Built by <span style={{ color: '#38bdf8', fontWeight: '600' }}>Raj Samanta</span> © {new Date().getFullYear()}
      </p>
    </footer>
  );
}