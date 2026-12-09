require('dotenv').config();
const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');
const express = require('express');
const cors = require('cors');
const { Resend } = require('resend');

const app = express();
const PORT = 5000;

const resend = new Resend(process.env.RESEND_API_KEY);

app.use(cors());
app.use(express.json());

// 1. Test route (GET)
app.get('/', (req, res) => {
  res.send('Hello from Node! Your backend server is running.');
});

// 2. Contact form route (POST)
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  try {
    const data = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: process.env.MY_EMAIL,
      subject: `New Portfolio Message from ${name}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `
    });

    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('Resend Error:', error);
    res.status(500).json({ error: 'Failed to send email.' });
  }
});

// 3. Fetch live GitHub repositories route (GET)
app.get('/api/projects', async (req, res) => {
  try {
const host = ['api', 'github', 'com'].join('.');
    const url = new URL('/users/' + process.env.GITHUB_USERNAME + '/repos', 'https://' + host);
    url.searchParams.set('sort', 'updated');
    url.searchParams.set('per_page', '6');

    const response = await fetch(url, {

        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          Accept: 'application/vnd.github+json'
        }
      }
    );
  if (!response.ok) {
   const errDetails = await response.json();
   console.log('GitHub rejected:', response.status, errDetails);
   return res.status(response.status).json({ error: 'Failed to fetch from GitHub', details: errDetails.message });
 }


    const repos = await response.json();

    // Keep only clean, useful details for your portfolio
    const formattedRepos = repos.map((repo) => ({
      id: repo.id,
      title: repo.name,
      description: repo.description || 'No description provided yet.',
      language: repo.language || 'Code',
      stars: repo.stargazers_count,
      github: repo.html_url,
      live: repo.homepage || ''
    }));

    res.json(formattedRepos);
  } catch (error) {
    console.error('GitHub Fetch Error:', error);
    res.status(500).json({ error: 'Server error fetching GitHub repos' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
