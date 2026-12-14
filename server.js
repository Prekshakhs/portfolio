const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Chatbot answers are shared with the page, see public/chatbot-data.js
const { getChatReply } = require('./public/chatbot-data.js');

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required." });
  }

  const botReply = getChatReply(message);

  // Simulate slight API delay for realism
  setTimeout(() => {
    res.json({ reply: botReply });
  }, 800 + Math.random() * 500);
});

// Fallback to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
