
import { generateShoppingReply } from '../services/aiService.js';
import { fallbackReply } from '../services/fallbackService.js';

export const chatWithAI = async (req, res) => {
  const { message, history = [] } = req.body || {};

  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({
      message: 'Please enter a message.'
    });
  }

  if (message.length > 1000 || !Array.isArray(history)) {
    return res.status(400).json({
      message: 'Invalid chat request.'
    });
  }

  try {
    const reply = await generateShoppingReply(
      message.trim(),
      history
    );

    return res.json({
      reply,
      mode: 'ai'
    });

  } catch (error) {
    console.error('[AppleVerse AI Chat]', error.message);

    return res.json({
      reply: fallbackReply(message),
      mode: 'fallback'
    });
  }
};
