import { FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaEnvelope, FaArrowRight } from 'react-icons/fa';

export default function Hero() {
  return (
    <section id="about" style={{
      minHeight: '85vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 8%',
      maxWidth: '1100px',
      margin: '0 auto'
    }}>
      <p style={{ color: '#38bdf8', fontWeight: '600', marginBottom: '0.5rem' }}>
        Hi, my name is
      </p>
      <h1 style={{ fontSize: '3.5rem', fontWeight: '700', lineHeight: '1.1', marginBottom: '1rem' }}>
        Raj Samanta.
      </h1>
      <h2 style={{ fontSize: '2.2rem', fontWeight: '600', color: '#94a3b8', marginBottom: '1.5rem' }}>
        I build modern web applications.
      </h2>
      <p style={{ maxWidth: '580px', color: '#cbd5e1', marginBottom: '2.5rem', fontSize: '1.05rem' }}>
        I’m a developer passionate about creating clean, responsive, and user-friendly websites using React and Node.js.
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flexWrap: 'wrap' }}>
        <a href="#projects" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: '#38bdf8',
          color: '#0f172a',
          padding: '0.85rem 1.6rem',
          borderRadius: '8px',
          fontWeight: '600'
        }}>
          View My Work <FaArrowRight />
        </a>
        <a href={'https://github.com/healiee'} target="_blank" rel="noreferrer" title="GitHub" style={{ fontSize: '1.6rem', color: '#cbd5e1' }}>
          <FaGithub />
        </a>
        <a href={'https://www.linkedin.com/in/raj-samanta-/'} target="_blank" rel="noreferrer" title="LinkedIn" style={{ fontSize: '1.6rem', color: '#cbd5e1' }}>
          <FaLinkedin />
        </a>
        <a href={'https://www.instagram.com/shhhh_raj/'} target="_blank" rel="noreferrer" title="Instagram" style={{ fontSize: '1.6rem', color: '#cbd5e1' }}>
          <FaInstagram />
        </a>
        <a href={'https://x.com/Healie_777'} target="_blank" rel="noreferrer" title="Twitter / X" style={{ fontSize: '1.6rem', color: '#cbd5e1' }}>
          <FaTwitter />
        </a>
        <a href="mailto:rajsamanta124@gmail.com" title="Email Me" style={{ fontSize: '1.6rem', color: '#cbd5e1' }}>
          <FaEnvelope />
        </a>
      </div>
    </section>
  );
}