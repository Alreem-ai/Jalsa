const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static assets from the current directory
app.use(express.static(path.join(__dirname)));

// Simple chat API endpoint
app.post('/api/chat', (req, res) => {
  const { message } = req.body || {};
  // For now, simply echo the user's message with a friendly reply.
  // In a real application, you would integrate AI logic here.
  const reply = message
    ? `هذا رد تجريبي على سؤالك: ${message}`
    : 'مرحباً! كيف يمكنني مساعدتك اليوم؟';
  res.json({ reply });
});

// Fallback to index.html for any other request (supports client‑side routing)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});