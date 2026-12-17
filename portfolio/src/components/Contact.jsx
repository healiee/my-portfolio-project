import { useState } from 'react';
import { FaPaperPlane } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus('Sending message...');

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('✅ Message sent! Thank you for reaching out.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus(`❌ ${data.error || 'Something went wrong.'}`);
      }
    } catch (error) {
      console.error('Contact error:', error);
      setStatus('❌ Could not connect to server. Please try again in a moment.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-container">
      <h2 className="section-title">
        Get In <span style={{ color: '#38bdf8' }}>Touch</span>
      </h2>
      <p className="section-subtitle">
        Have a project idea, internship opportunity, or just want to say hi? Send me a message below.
      </p>

      <form
        onSubmit={handleSubmit}
        className="glass-card"
        style={{
          maxWidth: '620px',
          padding: '2.2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem'
        }}
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="contact-input"
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="contact-input"
        />

        <textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          className="contact-input"
        ></textarea>

        <button type="submit" disabled={sending} className="btn-primary" style={{ alignSelf: 'flex-start' }}>
          {sending ? 'Sending...' : 'Send Message'} <FaPaperPlane />
        </button>

        {status && (
          <p style={{ color: '#38bdf8', fontWeight: '500', marginTop: '0.4rem' }}>
            {status}
          </p>
        )}
      </form>
    </section>
  );
}
