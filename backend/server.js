require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

const interactionSchema = new mongoose.Schema({
  prompt: String,
  response: String,
  createdAt: { type: Date, default: Date.now }
});
const Interaction = mongoose.model('Interaction', interactionSchema);

app.post('/api/ask-ai', async (req, res) => { 
  try {
    const { prompt } = req.body;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost:5173",
        "X-Title": "FutureBlink MERN Task"      
      },
      body: JSON.stringify({
        model: process.env.AI_MODEL, 
        messages: [{ role: "user", content: prompt }]
      })
    });

    const data = await response.json();

    console.log("OpenRouter Raw Response:", data);

    if (data.error) {
      return res.status(400).json({ error: `OpenRouter Error: ${data.error.message}` });
    }

    if (data.choices && data.choices.length > 0) {
      const aiAnswer = data.choices[0].message.content;
      res.json({ answer: aiAnswer });
    } else {
      res.status(500).json({ error: "Unexpected response format from AI provider" });
    }

  } catch (error) {
    console.error("Error calling OpenRouter:", error);
    res.status(500).json({ error: "Failed to fetch AI response" });
  }
});


app.post('/api/save', async (req, res) => {
  try {
    const { prompt, response } = req.body;
    const newInteraction = new Interaction({ prompt, response });
    await newInteraction.save();
    res.json({ message: "Saved successfully to MongoDB!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to save data" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});