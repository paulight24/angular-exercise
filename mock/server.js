// Mock API. Stands in for the middleware layer that sits between the app and
// our internal services.
const express = require('express');
const app = express();
app.use(express.json());

let stored = {
  fullName: 'Jordan Reyes',
  email: 'jordan.reyes@example.com',
  phone: '',
  preferredContact: 'EMAIL',
  marketingEmails: true,
};

// Fake internal service. Fails roughly 1 time in 3, the way a real one does.
function saveUpstream(profile) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.33) {
        const err = new Error('ECONNRESET');
        err.response = {
          status: 500,
          host: 'profile-service.internal.example',
          body: {
            message: 'Upstream connection reset',
            stack: 'at ProfileClient.put (/opt/profile/client.js:214:17)\n    at process.processTicksAndRejections',
            internalRef: 'PRF-99318822',
          },
        };
        return reject(err);
      }
      stored = { ...stored, ...profile };
      resolve(stored);
    }, 400);
  });
}

app.get('/api/profile', (req, res) => res.json(stored));

app.put('/api/profile', async (req, res) => {
  // PART B: look at what goes back to the browser when this throws.
  try {
    res.json(await saveUpstream(req.body));
  } catch (err) {
    res.status(500).json(err.response);
  }
});

app.listen(4300, () => console.log('mock API on http://localhost:4300'));
