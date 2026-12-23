
import React, { useState, useEffect, useRef } from 'react';
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import './AIChatbot.css';

const welcomeMessage = {
  role: 'model',
  text: "Hi! I'm your AppleVerse shopping assistant. Let me help you find the perfect Apple product."
};

const suggestions = [
  'Best iPhone under ₹1 lakh',
  'Which MacBook is best for students?',
  'Suggest an iPad for studying',
  'Best AirPods for music'
];

export const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([welcomeMessage]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const busyRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: 'smooth'
      });
    }
  }, [messages, loading, isOpen]);

  const sendMessage = async (value) => {
    const message = value.trim();

    if (!message || busyRef.current) return;

    busyRef.current = true;

    const history = messages
      .slice(1)
      .filter(item => !item.error)
      .slice(-8)
      .map(({ role, text }) => ({ role, text }));

    setMessages(prev => [
      ...prev,
      { role: 'user', text: message }
    ]);

    setInput('');
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/chat`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message,
            history
          })
        }
      );

      const data = await response.json();

      if (!response.ok || !data.reply) {
        throw new Error(data.message || 'Request failed');
      }

      setMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: data.reply,
          mode: data.mode
        }
      ]);

    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: 'Sorry, I am unable to connect right now. Please try again.',
          error: true
        }
      ]);
    } finally {
      setLoading(false);
      busyRef.current = false;
    }
  };

  const resetChat = () => {
    if (busyRef.current) return;

    setMessages([welcomeMessage]);
    setInput('');
  };

  return (
    <div className="av-chatbot">

      {isOpen && (
        <section className="av-chat-window">

          <header className="av-chat-header">
            <div className="av-chat-avatar">
              <Sparkles size={23} />
            </div>

            <div className="av-chat-heading">
              <h3>AppleVerse AI</h3>
              <span>Your personal shopping assistant</span>
            </div>

            <button
              className="av-chat-icon"
              onClick={resetChat}
              disabled={loading}
              aria-label="Reset conversation"
              title="Reset conversation"
            >
              <RotateCcw size={18} />
            </button>

            <button
              className="av-chat-icon"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X size={22} />
            </button>
          </header>

          <div
            className="av-chat-messages"
            role="log"
            aria-live="polite"
          >
            {messages.map((message, index) => (
              <div
                key={index}
                className={`av-chat-message ${
                  message.role === 'user'
                    ? 'av-user-message'
                    : 'av-ai-message'
                }`}
              >
                {message.role === 'model' && (
                  <div className="av-message-label">
                    <Sparkles size={12} />
                    {message.mode === 'fallback'
                      ? 'Catalogue Assistant'
                      : 'AppleVerse AI'}
                  </div>
                )}

                <div className="av-message-text">
                  {message.text}
                </div>
              </div>
            ))}

            {messages.length === 1 && (
              <div className="av-chat-suggestions">
                <p>Explore with AI</p>

                {suggestions.map(suggestion => (
                  <button
                    key={suggestion}
                    onClick={() => sendMessage(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {loading && (
              <div className="av-typing">
                <span />
                <span />
                <span />
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            className="av-chat-form"
            onSubmit={e => {
              e.preventDefault();
              sendMessage(input);
            }}
          >
            <input
              type="text"
              placeholder="Ask about Apple products..."
              aria-label="Your message"
              value={input}
              maxLength={1000}
              onChange={e => setInput(e.target.value)}
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <Send size={19} />
            </button>
          </form>

          <div className="av-chat-disclaimer">
            AI recommendations may contain mistakes.
          </div>

        </section>
      )}

      <button
        className="av-chat-toggle"
        onClick={() => setIsOpen(prev => !prev)}
        aria-label={isOpen ? 'Close assistant' : 'Open assistant'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X size={27} />
        ) : (
          <MessageCircle size={27} />
        )}
      </button>

    </div>
  );
};
