import { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(''); // '', 'sending', 'success', 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.9rem 1rem',
    borderRadius: '8px',
    border: '1px solid #334155',
    backgroundColor: '#1e293b',
    color: '#f8fafc',
    fontSize: '1rem',
    outline: 'none'
  };

  return (
    <section id="contact" style={{ padding: '5rem 8%', maxWidth: '700px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '2.2rem', fontWeight: '700', marginBottom: '0.5rem' }}>
        Get In <span style={{ color: '#38bdf8' }}>Touch</span>
      </h2>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
        Have a question or want to work together? Send me a message below.
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          style={inputStyle}
        />

        <button
          type="submit"
          disabled={status === 'sending'}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            backgroundColor: '#38bdf8',
            color: '#0f172a',
            padding: '0.95rem 1.8rem',
            borderRadius: '8px',
            border: 'none',
            fontWeight: '700',
            fontSize: '1rem',
            cursor: 'pointer'
          }}
        >
          {status === 'sending' ? 'Sending...' : <>Send Message <FaPaperPlane /></>}
        </button>

        {status === 'success' && (
          <p style={{ color: '#4ade80', fontWeight: '600' }}>
            Message sent! Check your Gmail inbox.
          </p>
        )}
        {status === 'error' && (
          <p style={{ color: '#f87171', fontWeight: '600' }}>
            Something went wrong. Make sure your Node server (port 5000) is running!
          </p>
        )}
      </form>
    </section>
  );
}
