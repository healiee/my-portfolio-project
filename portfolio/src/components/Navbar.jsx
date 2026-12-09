import { FaCode } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1.2rem 8%',
      backgroundColor: 'rgba(15, 23, 42, 0.9)',
      position: 'sticky',
      top: 0,
      borderBottom: '1px solid #1e293b',
      zIndex: 100
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '700', fontSize: '1.25rem', color: '#38bdf8' }}>
        <FaCode />
        <span>Raj Samanta</span>
      </div>

      <div style={{ display: 'flex', gap: '2rem', fontSize: '0.95rem', color: '#cbd5e1' }}>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact" style={{ color: '#38bdf8', fontWeight: '600' }}>Contact</a>
      </div>
    </nav>
  );
}
