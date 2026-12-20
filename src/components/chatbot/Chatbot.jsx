import { useState, useRef, useEffect } from 'react';
import { getBotResponse } from './chatbotData';
import { profile } from '../../data/profile';
import styles from './Chatbot.module.css';

/**
 * Static rule-based chatbot component
 * Helps visitors learn about Kyle's background, skills, and contact info
 */
const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm Kyle's assistant. Ask me about his background, tech stack, or how to contact him!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesRef = useRef(null);
  const inputRef = useRef(null);
  const toggleRef = useRef(null);
  const nextId = useRef(2);
  const timers = useRef(new Set());

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const log = messagesRef.current;
    if (isOpen && log) log.scrollTop = log.scrollHeight;
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus({ preventScroll: true });
  }, [isOpen]);

  const send = (query) => {
    const text = query.trim();
    if (!text) return;
    const id = nextId.current++;
    const replyId = nextId.current++;
    setMessages(prev => [...prev, { id, text, sender: 'user' }]);
    const timer = setTimeout(() => {
      timers.current.delete(timer);
      setMessages(prev => [...prev, { id: replyId, text: getBotResponse(text), sender: 'bot' }]);
    }, 500);
    timers.current.add(timer);
  };

  const handleSendMessage = (event) => {
    event.preventDefault();
    send(inputValue);
    setInputValue('');
  };

  const quickActions = [
    { label: 'Projects', query: 'Featured projects' },
    { label: 'Availability', query: 'Availability' },
    { label: 'QA Lab', query: 'QA Lab' }
  ];

  return (
    <>
      {/* Floating chat button */}
      <button
        className={`${styles.chatButton} ${isOpen ? styles.open : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        ref={toggleRef}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
        aria-controls={isOpen ? "portfolio-chat" : undefined}
      >
        {isOpen ? (
          // Close icon
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          // Chat icon
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      {/* Chat window */}
      {isOpen && (
        <div id="portfolio-chat" role="region" aria-label="Kyle’s assistant" className={styles.chatWindow} onKeyDown={event => { if (event.key === "Escape") { setIsOpen(false); toggleRef.current?.focus(); } }}>
          {/* Header */}
          <div className={styles.chatHeader}>
            <div className={styles.headerInfo}>
              <div className={styles.avatar}>K</div>
              <div>
                <h3 className={styles.headerTitle}>Kyle's Assistant</h3>
                <p className={styles.headerSubtitle}>Ask about the portfolio!</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div ref={messagesRef} role="log" aria-live="polite" aria-label="Chat messages" className={styles.chatMessages}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`${styles.message} ${styles[message.sender]}`}
              >
                <div className={styles.messageBubble}>
                  {message.text}
                  {message.sender === 'bot' && message.text.includes('résumé') && <a className="textLink" href={profile.resume} download> Download PDF ↓</a>}
                  {message.sender === 'bot' && message.text.includes('QA Engineering Lab') && <a className="textLink" href="/#lab" onClick={() => setIsOpen(false)}> Explore lab →</a>}
                </div>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          {messages.length <= 2 && (
            <div className={styles.quickActions}>
              <a className={styles.quickButton} download href={profile.resume}>Résumé ↓</a>
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  className={styles.quickButton}
                  onClick={() => send(action.query)}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}

          {/* Input form */}
          <form className={styles.chatInput} onSubmit={handleSendMessage}>
            <input
              type="text"
              ref={inputRef}
              aria-label="Your question"
              maxLength={500}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask me something..."
              className={styles.input}
            />
            <button
              type="submit"
              className={styles.sendButton}
              aria-label="Send message"
              disabled={!inputValue.trim()}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default Chatbot;
