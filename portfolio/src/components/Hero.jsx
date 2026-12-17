import { FaGithub, FaLinkedin, FaInstagram, FaTwitter, FaFacebook, FaEnvelope, FaArrowRight } from 'react-icons/fa';

export default function Hero() {
  return (
    <section id="about" className="hero-grid">
      {/* Left Side: Intro Text & Social Icons */}
      <div>
        <p style={{ color: '#38bdf8', fontWeight: '600', marginBottom: '0.5rem' }}>
          Hi, my name is
        </p>
        <h1 className="hero-title">
          Raj Samanta.
        </h1>
        <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2.1rem)', fontWeight: '600', color: '#94a3b8', marginBottom: '1.2rem' }}>
          I build modern web applications.
        </h2>
        <p style={{ maxWidth: '560px', color: '#cbd5e1', marginBottom: '2.2rem', fontSize: '1.05rem' }}>
          I’m a developer passionate about creating clean, responsive, and user-friendly websites using React and Node.js.
        </p>

        <div className="hero-socials" style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', flexWrap: 'wrap' }}>
          <a href="#projects" className="btn-primary">
            View My Work <FaArrowRight />
          </a>

          <a href={'https://' + 'https://github.com'} target="_blank" rel="noreferrer" title="GitHub" style={{ fontSize: '1.6rem', color: '#cbd5e1' }}>
            <FaGithub />
          </a>
          <a href="PASTE_YOUR_LINKEDIN_LINK" target="_blank" rel="noreferrer" title="LinkedIn" style={{ fontSize: '1.6rem', color: '#cbd5e1' }}>
            <FaLinkedin />
          </a>
          <a href="PASTE_YOUR_INSTAGRAM_LINK" target="_blank" rel="noreferrer" title="Instagram" style={{ fontSize: '1.6rem', color: '#cbd5e1' }}>
            <FaInstagram />
          </a>
          <a href="PASTE_YOUR_X_LINK" target="_blank" rel="noreferrer" title="Twitter / X" style={{ fontSize: '1.6rem', color: '#cbd5e1' }}>
            <FaTwitter />
          </a>
          <a href="PASTE_YOUR_FACEBOOK_LINK" target="_blank" rel="noreferrer" title="Facebook" style={{ fontSize: '1.6rem', color: '#cbd5e1' }}>
            <FaFacebook />
          </a>
          <a href="mailto:rajsamanta124@gmail.com" title="Email Me" style={{ fontSize: '1.6rem', color: '#cbd5e1' }}>
            <FaEnvelope />
          </a>
        </div>
      </div>

      {/* Right Side: Circular Glowing Profile Photo */}
      <div className="hero-photo-wrapper">
        <img
          src="/profile.jpg"
          alt="Raj Samanta"
          className="hero-photo"
        />
      </div>
    </section>
  );
}
