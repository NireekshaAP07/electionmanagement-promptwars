const express = require('express');
const router = express.Router();
const OpenAI = require('openai');

// Check if OpenAI key is provided
let openai;
try {
  if (process.env.OPENAI_API_KEY) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  } else {
    console.warn('OPENAI_API_KEY is not set. Chat will use mock responses.');
  }
} catch (error) {
  console.error('Failed to initialize OpenAI client:', error);
}

// In-memory conversation store for simplicity (in production, use a database or session)
const conversations = {};

router.post('/', async (req, res) => {
  try {
    const { message, sessionId = 'default' } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!openai) {
      // Mock response for development without API key
      return res.json({ 
        reply: `This is a mock response. I received: "${message}". Please set OPENAI_API_KEY in the backend to enable real AI.` 
      });
    }

    // Initialize conversation if it doesn't exist
    if (!conversations[sessionId]) {
      conversations[sessionId] = [
        { 
          role: 'system', 
          content: `You are the KarVote AI Assistant, an expert on the Karnataka voting process and elections. 
                    Your goal is to help citizens understand how to register to vote, know the deadlines, and participate in elections.
                    Provide clear, concise, and accurate information based on the Election Commission of India guidelines.
                    Be helpful, polite, and encourage democratic participation.`
        }
      ];
    }

    // Add user message to conversation history
    conversations[sessionId].push({ role: 'user', content: message });

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: conversations[sessionId],
      max_tokens: 500,
      temperature: 0.7,
    });

    const assistantReply = completion.choices[0].message.content;

    // Add assistant reply to history
    conversations[sessionId].push({ role: 'assistant', content: assistantReply });

    // Keep conversation history reasonably sized to avoid token limits
    if (conversations[sessionId].length > 15) {
      // Keep system prompt (index 0) and remove oldest messages
      conversations[sessionId].splice(1, 2);
    }

    res.json({ reply: assistantReply });

  } catch (error) {
    console.error('Chat API Error:', error);
    res.status(500).json({ error: 'An error occurred while processing your request.' });
  }
});

module.exports = router;
