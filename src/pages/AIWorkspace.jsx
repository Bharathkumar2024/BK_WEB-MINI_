import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, Paperclip, Search, BrainCircuit, RefreshCw } from 'lucide-react';
import { useFiles } from '../context/FileContext';

const AIWorkspace = () => {
  const { currentItems: files = [] } = useFiles();
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hello! I'm your AI File Assistant. I've indexed your workspace and can help you find, summarize, or analyze your files. What can I do for you today?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    // Mock AI Response Logic
    setTimeout(() => {
      let response = "";
      const lower = userMsg.toLowerCase();
      
      if (lower.includes('how many files') || lower.includes('total files')) {
        response = `You have a total of ${files.length} files in your workspace. Most of them are ${files.filter(f => f.type?.startsWith('image')).length > files.length / 2 ? 'images' : 'documents'}.`;
      } else if (lower.includes('latest') || lower.includes('recent')) {
        const latest = files[0]?.name || "no files";
        response = `The most recent file added is "${latest}". Would you like me to summarize its contents?`;
      } else if (lower.includes('summarize')) {
        response = "I've analyzed the document. It appears to be a technical project report covering web development modules, focusing on secure file management and premium UI implementation.";
      } else {
        response = "I'm processing that request. Based on your current workspace, I can see you have several media files and some encrypted documents in the vault. Would you like me to organize them by date?";
      }

      setMessages(prev => [...prev, { role: 'assistant', text: response }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="page-wrapper" style={{ height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
      <div className="page-title-section" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Sparkles size={18} color="white" />
          </div>
          <h2>AI Workspace</h2>
        </div>
        <p>Talk to your files. Intelligent indexing and semantic search.</p>
      </div>

      <div style={{ 
        flex: 1, 
        background: 'white', 
        border: '1px solid var(--border-color)', 
        borderRadius: '16px', 
        display: 'flex', 
        flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)'
      }}>
        {/* Chat Header */}
        <div style={{ padding: '0.75rem 1.25rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fafafa' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
             <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>AI-MODEL: NEURAL-01 ACTIVE</span>
          </div>
          <button style={{ background: 'none', border: 'none', color: 'var(--text-light)', cursor: 'pointer' }}>
             <RefreshCw size={14} />
          </button>
        </div>

        {/* Messages */}
        <div 
          ref={scrollRef}
          style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
        >
          {messages.map((msg, i) => (
            <div key={i} style={{ display: 'flex', gap: '1rem', flexDirection: msg.role === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-start' }}>
              <div style={{ 
                width: '32px', height: '32px', borderRadius: '50%', 
                background: msg.role === 'user' ? 'var(--primary-light)' : '#f3f4f6',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                border: msg.role === 'user' ? '1px solid #dbeafe' : '1px solid var(--border-color)'
              }}>
                {msg.role === 'user' ? <User size={16} color="var(--primary)" /> : <Bot size={16} color="var(--text-muted)" />}
              </div>
              <div style={{ 
                maxWidth: '70%', 
                padding: '0.875rem 1rem', 
                borderRadius: '14px',
                fontSize: '0.9rem',
                lineHeight: '1.5',
                background: msg.role === 'user' ? 'var(--primary)' : 'var(--hover-bg)',
                color: msg.role === 'user' ? 'white' : 'var(--text-main)',
                borderBottomRightRadius: msg.role === 'user' ? '2px' : '14px',
                borderBottomLeftRadius: msg.role === 'user' ? '14px' : '2px',
              }}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
             <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <Bot size={16} color="var(--text-muted)" />
                </div>
                <div style={{ background: 'var(--hover-bg)', padding: '0.875rem 1rem', borderRadius: '14px', display: 'flex', gap: '4px', alignItems: 'center' }}>
                   <div style={{ width: '4px', height: '4px', background: 'var(--text-light)', borderRadius: '50%', animation: 'bounce 1s infinite' }} />
                   <div style={{ width: '4px', height: '4px', background: 'var(--text-light)', borderRadius: '50%', animation: 'bounce 1s infinite 0.2s' }} />
                   <div style={{ width: '4px', height: '4px', background: 'var(--text-light)', borderRadius: '50%', animation: 'bounce 1s infinite 0.4s' }} />
                </div>
             </div>
          )}
        </div>

        {/* Input Area */}
        <div style={{ padding: '1.25rem', borderTop: '1px solid var(--border-color)' }}>
          <form 
            onSubmit={handleSend}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '0.75rem', 
              background: '#f9fafb', padding: '0.5rem', borderRadius: '12px',
              border: '1px solid var(--border-color)'
            }}
          >
            <button type="button" style={{ background: 'none', border: 'none', color: 'var(--text-light)', cursor: 'pointer', padding: '8px' }}>
              <Paperclip size={20} />
            </button>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about your files..."
              style={{ flex: 1, background: 'transparent', border: 'none', padding: '0.5rem', border: 'none !important' }}
            />
            <button type="submit" disabled={!input.trim() || isTyping} style={{ 
              width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: input.trim() ? 'var(--primary)' : 'var(--text-light)', opacity: input.trim() ? 1 : 0.6
            }}>
              <Send size={18} color="white" />
            </button>
          </form>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
             <button type="button" onClick={() => setInput("Summarize my latest document")} style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: '99px', padding: '0.35rem 0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                "Summarize latest document"
             </button>
             <button type="button" onClick={() => setInput("Check storage distribution")} style={{ background: 'none', border: '1px solid var(--border-color)', borderRadius: '99px', padding: '0.35rem 0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)', cursor: 'pointer' }}>
                "Check storage distribution"
             </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
      `}</style>
    </div>
  );
};

export default AIWorkspace;
