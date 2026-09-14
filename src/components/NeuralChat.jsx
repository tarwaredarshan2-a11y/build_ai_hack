import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, FileText, Zap, ChevronDown, Check } from 'lucide-react';

export default function NeuralChat({ documents, messages, onSendMessage, activeDoc, onSelectDoc }) {
  const [input, setInput] = useState('');
  const [showDocSelector, setShowDocSelector] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  const handleQuickQuestion = (q) => {
    onSendMessage(q);
  };

  return (
    <div className="glass-panel" style={{
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 160px)',
      minHeight: '600px',
      overflow: 'hidden'
    }}>
      {/* Header with Active Document Selector Dropdown */}
      <div style={{
        padding: '16px 24px',
        borderBottom: '1px solid var(--border-glass)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(15, 18, 26, 0.65)',
        position: 'relative'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)'
          }}>
            <Bot size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              Neural Multimodal Assistant
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#10b981',
                boxShadow: '0 0 10px #10b981'
              }} />
            </h3>
            
            {/* Interactive Grounded Document Selector Dropdown */}
            <div style={{ position: 'relative', marginTop: '2px' }}>
              <button 
                onClick={() => setShowDocSelector(!showDocSelector)}
                style={{
                  background: 'rgba(99, 102, 241, 0.15)',
                  border: '1px solid rgba(99, 102, 241, 0.35)',
                  color: '#818cf8',
                  padding: '3px 10px',
                  borderRadius: '6px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <FileText size={13} />
                <span>Active Context: <strong>{activeDoc ? activeDoc.title : `All (${documents.length}) Files`}</strong></span>
                <ChevronDown size={13} />
              </button>

              {/* Dropdown Menu */}
              {showDocSelector && (
                <div style={{
                  position: 'absolute',
                  top: '28px',
                  left: 0,
                  width: '320px',
                  background: 'rgba(15, 18, 26, 0.95)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  borderRadius: '10px',
                  padding: '8px',
                  zIndex: 200,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 700, padding: '4px 8px', textTransform: 'uppercase' }}>
                    Select Grounded File Context
                  </div>

                  {/* Option: All Files */}
                  <div 
                    onClick={() => { onSelectDoc(null); setShowDocSelector(false); }}
                    style={{
                      padding: '8px 10px',
                      borderRadius: '6px',
                      background: !activeDoc ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                      color: !activeDoc ? '#fff' : 'var(--text-muted)',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <span>🌐 Entire Repository ({documents.length} Files)</span>
                    {!activeDoc && <Check size={14} style={{ color: '#818cf8' }} />}
                  </div>

                  <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', margin: '4px 0' }} />

                  {/* Individual Files */}
                  {documents.map((doc) => (
                    <div 
                      key={doc.id}
                      onClick={() => { onSelectDoc(doc); setShowDocSelector(false); }}
                      style={{
                        padding: '8px 10px',
                        borderRadius: '6px',
                        background: activeDoc?.id === doc.id ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                        color: activeDoc?.id === doc.id ? '#fff' : 'var(--text-muted)',
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}
                    >
                      <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '240px' }}>
                        📄 {doc.title}
                      </span>
                      {activeDoc?.id === doc.id && <Check size={14} style={{ color: '#818cf8' }} />}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Status Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '6px 12px',
          borderRadius: '20px',
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          color: '#34d399',
          fontSize: '0.78rem',
          fontWeight: 600
        }}>
          <Zap size={14} /> Grounded RAG Inference
        </div>
      </div>

      {/* Messages Container */}
      <div style={{
        flex: 1,
        padding: '24px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}>
        {messages.map((msg) => (
          <div 
            key={msg.id}
            style={{
              display: 'flex',
              gap: '14px',
              justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start'
            }}
          >
            {msg.sender === 'ai' && (
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'rgba(99, 102, 241, 0.2)',
                border: '1px solid rgba(99, 102, 241, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#818cf8',
                flexShrink: 0
              }}>
                <Sparkles size={18} />
              </div>
            )}

            <div style={{
              maxWidth: '75%',
              background: msg.sender === 'user' ? 'linear-gradient(135deg, #6366f1, #4f46e5)' : 'rgba(255, 255, 255, 0.05)',
              border: msg.sender === 'user' ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
              padding: '16px 20px',
              borderRadius: msg.sender === 'user' ? '18px 18px 2px 18px' : '18px 18px 18px 2px',
              color: '#fff',
              fontSize: '0.92rem',
              lineHeight: '1.55',
              boxShadow: msg.sender === 'user' ? '0 4px 20px rgba(99, 102, 241, 0.3)' : 'none'
            }}>
              <div style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</div>

              {/* Citation Badges */}
              {msg.sources && msg.sources.length > 0 && (
                <div style={{
                  marginTop: '12px',
                  paddingTop: '10px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flexWrap: 'wrap'
                }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600 }}>Citations:</span>
                  {msg.sources.map((src, i) => (
                    <span key={i} style={{
                      fontSize: '0.72rem',
                      padding: '2px 8px',
                      borderRadius: '6px',
                      background: 'rgba(6, 182, 212, 0.15)',
                      color: '#22d3ee',
                      border: '1px solid rgba(6, 182, 212, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <FileText size={12} /> {src}
                    </span>
                  ))}
                </div>
              )}

              <span style={{
                display: 'block',
                textAlign: 'right',
                fontSize: '0.7rem',
                color: msg.sender === 'user' ? 'rgba(255, 255, 255, 0.7)' : 'var(--text-dim)',
                marginTop: '6px'
              }}>
                {msg.timestamp}
              </span>
            </div>

            {msg.sender === 'user' && (
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                flexShrink: 0
              }}>
                <User size={18} />
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompts */}
      <div style={{
        padding: '10px 20px',
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        background: 'rgba(15, 18, 26, 0.3)',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        {[
          `Summarize ${activeDoc ? activeDoc.title.split('.')[0] : 'repository'}`,
          "What are the main architecture bottlenecks?",
          "Generate 3 study flashcards"
        ].map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleQuickQuestion(prompt)}
            style={{
              whiteSpace: 'nowrap',
              padding: '6px 14px',
              borderRadius: '20px',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#c7d2fe',
              fontSize: '0.78rem',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(99, 102, 241, 0.2)';
              e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            }}
          >
            💡 {prompt}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <form onSubmit={handleSubmit} style={{
        padding: '16px 24px',
        borderTop: '1px solid var(--border-glass)',
        background: 'rgba(18, 22, 32, 0.8)',
        display: 'flex',
        gap: '12px',
        alignItems: 'center'
      }}>
        <input 
          type="text"
          placeholder={activeDoc ? `Ask a question grounded in ${activeDoc.title}...` : "Ask a question across all documents in your vault..."}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            flex: 1,
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '12px',
            padding: '12px 18px',
            color: '#fff',
            fontSize: '0.92rem',
            outline: 'none',
            transition: 'all 0.2s ease'
          }}
          onFocus={(e) => e.target.style.borderColor = 'var(--accent-primary)'}
          onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)'}
        />

        <button 
          type="submit" 
          className="gradient-btn"
          disabled={!input.trim()}
          style={{
            padding: '12px 20px',
            borderRadius: '12px',
            opacity: input.trim() ? 1 : 0.5,
            cursor: input.trim() ? 'pointer' : 'not-allowed'
          }}
        >
          <Send size={18} />
          <span>Ask AI</span>
        </button>
      </form>
    </div>
  );
}
