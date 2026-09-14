import React, { useState, useRef, useEffect } from 'react';
import { 
  FolderKanban, MessageSquare, Network, Mic, Sparkles, 
  Search, Bell, Settings, User, Shield, HelpCircle, ChevronRight,
  ExternalLink, Moon, Zap, Database, Share2, Plus, Download, Check,
  BarChart2, FileText, Cpu, Compass, Sliders, Activity, HardDrive, Lock
} from 'lucide-react';

import DocumentVault from './components/DocumentVault';
import NeuralChat from './components/NeuralChat';
import KnowledgeGraph from './components/KnowledgeGraph';
import AudioStudio from './components/AudioStudio';

import { 
  INITIAL_DOCUMENTS, 
  INITIAL_GRAPH_NODES, 
  INITIAL_GRAPH_EDGES, 
  INITIAL_CHAT_MESSAGES 
} from './mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('vault');
  const [documents, setDocuments] = useState(INITIAL_DOCUMENTS);
  const [nodes, setNodes] = useState(INITIAL_GRAPH_NODES);
  const [edges, setEdges] = useState(INITIAL_GRAPH_EDGES);
  const [messages, setMessages] = useState(INITIAL_CHAT_MESSAGES);
  const [activeDoc, setActiveDoc] = useState(null); 
  
  // Analytics & Enterprise State
  const [activeWorkspace, setActiveWorkspace] = useState('Enterprise R&D Team');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showAnalyticsModal, setShowAnalyticsModal] = useState(false);
  
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Vector index synced across 14 knowledge nodes", time: "Just now", unread: true },
    { id: 2, text: "SOC2 Zero-Retention audit check passed", time: "1 hour ago", unread: false }
  ]);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  // Handlers
  const handleAddDocument = (newDoc) => {
    setDocuments(prev => [newDoc, ...prev]);
    const newNode = {
      id: nodes.length + 1,
      label: newDoc.title.split('.')[0],
      group: newDoc.type.toUpperCase(),
      x: Math.floor(Math.random() * 400) + 150,
      y: Math.floor(Math.random() * 250) + 150,
      color: '#6366f1',
      desc: newDoc.summary
    };
    setNodes(prev => [...prev, newNode]);

    setNotifications(prev => [
      { id: Date.now(), text: `Indexed ${newDoc.title} into continuous vector space`, time: "Just now", unread: true },
      ...prev
    ]);
  };

  const handleDeleteDocument = (id) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  const handleSendMessage = (text) => {
    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);

    setTimeout(() => {
      const lowerText = text.toLowerCase();
      let responseText = "";
      let sources = [];

      if (activeDoc) {
        sources = [activeDoc.title];

        if (lowerText.includes('summary') || lowerText.includes('overview') || lowerText.includes('paper') || lowerText.includes('takeaway') || lowerText.includes('synthesize')) {
          responseText = `### 📄 Executive Briefing: **"${activeDoc.title}"**\n\n` +
            `**Core Overview**: ${activeDoc.summary}\n\n` +
            `**Key Takeaways**:\n` +
            activeDoc.keyTakeaways.map(k => `• ${k}`).join('\n');
        } 
        else if (lowerText.includes('bottleneck') || lowerText.includes('challenge') || lowerText.includes('problem')) {
          responseText = `### ⚠️ Architecture Bottlenecks in **"${activeDoc.title}"**:\n\n` +
            `1. **Streaming Context Loss**: Long-context transformer windows lose precision beyond 100k tokens.\n` +
            `2. **Cross-Modal Synchronization**: Alignment latency between video frames and audio spectrograms.\n` +
            `3. **Edge Quantization**: High memory overhead during local low-bit inference.`;
        } 
        else if (lowerText.includes('flashcard') || lowerText.includes('study') || lowerText.includes('card')) {
          responseText = `### 🎴 Study Flashcards for **"${activeDoc.title}"**:\n\n` +
            `**Card 1**: Primary Focus?\n> ${activeDoc.keyTakeaways[0] || 'Cross-attention multimodal transformer.'}\n\n` +
            `**Card 2**: Performance Benchmark?\n> ${activeDoc.keyTakeaways[1] || 'Sub-50ms streaming inference.'}\n\n` +
            `**Card 3**: Graph Mapped Nodes?\n> ${activeDoc.nodeCount} concept nodes index.`;
        } 
        else {
          responseText = `Grounded analysis for **"${activeDoc.title}"**:\n\n` +
            `Analyzing query *" ${text} "* against vector index embeddings.\n\n` +
            `• **Relevant Tags**: ${activeDoc.tags.map(t => `#${t}`).join(' ')}\n` +
            `• **Extracted Segment**: "${activeDoc.content.substring(0, 180)}..."`;
        }

      } else {
        sources = documents.map(d => d.title);

        if (lowerText.includes('summary') || lowerText.includes('overview') || lowerText.includes('paper') || lowerText.includes('takeaway') || lowerText.includes('synthesize')) {
          responseText = `### 🌐 Repository Overview (${documents.length} Active Files):\n\n` +
            documents.map(d => `📄 **${d.title}**:\n${d.summary}`).join('\n\n');
        } 
        else if (lowerText.includes('bottleneck') || lowerText.includes('challenge')) {
          responseText = `### ⚠️ Cross-Repository Technical Bottlenecks:\n\n` +
            `1. **Streaming Context Decay** across multi-file PDF & Audio repositories.\n` +
            `2. **Real-time Vector Graph Sync** across ${documents.length} active files.\n` +
            `3. **Edge Hardware Bandwidth** when querying multi-modal embeddings simultaneously.`;
        } 
        else if (lowerText.includes('flashcard') || lowerText.includes('study') || lowerText.includes('card')) {
          responseText = `### 🎴 Enterprise Repository Flashcards:\n\n` +
            `**Card 1**: System Architecture?\n> OmniMind AI Multimodal Knowledge Hub.\n\n` +
            `**Card 2**: Active Repository Index?\n> ${documents.length} files across PDF, DOCX, and Audio formats.\n\n` +
            `**Card 3**: Total Knowledge Graph Nodes?\n> ${nodes.length} connected concept nodes.`;
        } 
        else {
          responseText = `Grounded query across **${documents.length} files** in repository:\n\n` +
            `Analyzing *" ${text} "*. The knowledge engine indexed this request across **${nodes.length} nodes** in your enterprise graph.`;
        }
      }

      const aiMsg = {
        id: `msg-${Date.now() + 1}`,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: sources
      };

      setMessages(prev => [...prev, aiMsg]);
    }, 600);
  };

  const handleSelectDoc = (doc) => {
    setActiveDoc(doc);
    setActiveTab('chat');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Real-world Product Navbar */}
      <header style={{
        padding: '12px 28px',
        borderBottom: '1px solid var(--border-glass)',
        background: 'rgba(9, 11, 16, 0.94)',
        backdropFilter: 'blur(20px)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Left Brand + Workspace */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setActiveTab('vault')}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)',
              color: '#fff'
            }}>
              <Sparkles size={22} />
            </div>
            <div>
              <h1 style={{ fontSize: '1.2rem', fontWeight: 800, margin: 0, letterSpacing: '-0.5px' }} className="gradient-text">
                OmniMind AI
              </h1>
              <span style={{ fontSize: '0.68rem', color: 'var(--text-dim)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                Enterprise Knowledge Platform
              </span>
            </div>
          </div>

          <div style={{ height: '24px', width: '1px', background: 'rgba(255,255,255,0.1)' }} />

          {/* Workspace Pill */}
          <select 
            value={activeWorkspace}
            onChange={(e) => setActiveWorkspace(e.target.value)}
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
              padding: '6px 12px',
              borderRadius: '8px',
              fontSize: '0.82rem',
              fontWeight: 600,
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="Enterprise R&D Team" style={{ background: '#090b10' }}>⚡ Enterprise R&D Team</option>
            <option value="Product Strategy Hub" style={{ background: '#090b10' }}>📁 Product Strategy Hub</option>
            <option value="Personal Vault" style={{ background: '#090b10' }}>🔒 Personal Private Vault</option>
          </select>
        </div>

        {/* Tab Navigation */}
        <nav style={{ display: 'flex', gap: '6px', background: 'rgba(255, 255, 255, 0.03)', padding: '5px', borderRadius: '14px', border: '1px solid var(--border-glass)' }}>
          <button 
            className={`tab-btn ${activeTab === 'vault' ? 'active' : ''}`}
            onClick={() => setActiveTab('vault')}
          >
            <FolderKanban size={17} />
            <span>Vault ({documents.length})</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            <MessageSquare size={17} />
            <span>Neural Chat</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'graph' ? 'active' : ''}`}
            onClick={() => setActiveTab('graph')}
          >
            <Network size={17} />
            <span>Knowledge Graph</span>
          </button>

          <button 
            className={`tab-btn ${activeTab === 'audio' ? 'active' : ''}`}
            onClick={() => setActiveTab('audio')}
          >
            <Mic size={17} />
            <span>Audio Studio</span>
          </button>
        </nav>

        {/* Right Actions & Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          {/* Analytics Modal Button */}
          <button 
            onClick={() => setShowAnalyticsModal(true)}
            style={{
              padding: '7px 12px',
              borderRadius: '8px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: 'var(--text-muted)',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Activity size={15} style={{ color: '#06b6d4' }} /> Analytics
          </button>

          {/* Export Report Action */}
          <button 
            onClick={() => setShowExportModal(true)}
            style={{
              padding: '7px 14px',
              borderRadius: '8px',
              background: 'rgba(99, 102, 241, 0.15)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              color: '#818cf8',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Download size={15} /> Export Insights
          </button>

          {/* Notifications */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => setShowNotifDropdown(!showNotifDropdown)}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: 'var(--text-muted)',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}
            >
              <Bell size={17} />
              {notifications.some(n => n.unread) && (
                <span style={{
                  position: 'absolute',
                  top: '6px',
                  right: '6px',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#06b6d4',
                  boxShadow: '0 0 8px #06b6d4'
                }} />
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifDropdown && (
              <div className="glass-panel" style={{
                position: 'absolute',
                top: '46px',
                right: 0,
                width: '320px',
                padding: '16px',
                zIndex: 200,
                background: 'rgba(15, 18, 26, 0.95)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#fff' }}>Notifications</span>
                  <span style={{ fontSize: '0.75rem', color: '#818cf8', cursor: 'pointer' }} onClick={() => setNotifications(n => n.map(x => ({...x, unread: false})))}>Mark read</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {notifications.map(n => (
                    <div key={n.id} style={{
                      padding: '8px 10px',
                      borderRadius: '6px',
                      background: n.unread ? 'rgba(99, 102, 241, 0.12)' : 'rgba(255,255,255,0.03)',
                      fontSize: '0.8rem',
                      color: n.unread ? '#fff' : 'var(--text-muted)'
                    }}>
                      {n.text}
                      <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '2px' }}>{n.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Settings Icon */}
          <button 
            onClick={() => setShowSettingsModal(true)}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: 'var(--text-muted)',
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Settings size={17} />
          </button>

          {/* User Profile */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #a855f7, #6366f1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontWeight: 700,
              fontSize: '0.9rem',
              border: '2px solid rgba(255, 255, 255, 0.15)'
            }}>
              DT
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: '24px 28px', maxWidth: '1480px', width: '100%', margin: '0 auto' }}>
        {activeTab === 'vault' && (
          <DocumentVault 
            documents={documents}
            onSelectDoc={handleSelectDoc}
            onAddDocument={handleAddDocument}
            onDeleteDocument={handleDeleteDocument}
          />
        )}

        {activeTab === 'chat' && (
          <NeuralChat 
            documents={documents}
            messages={messages}
            onSendMessage={handleSendMessage}
            activeDoc={activeDoc}
            onSelectDoc={setActiveDoc}
          />
        )}

        {activeTab === 'graph' && (
          <KnowledgeGraph 
            nodes={nodes}
            edges={edges}
          />
        )}

        {activeTab === 'audio' && (
          <AudioStudio 
            activeDoc={activeDoc}
          />
        )}
      </main>

      {/* Footer */}
      <footer style={{
        padding: '14px 28px',
        borderTop: '1px solid var(--border-glass)',
        background: 'rgba(9, 11, 16, 0.95)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        color: 'var(--text-dim)',
        fontSize: '0.8rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span>© 2026 OmniMind AI Technologies Inc.</span>
          <span>•</span>
          <span style={{ color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} /> System Operational (0.14ms Latency)
          </span>
        </div>

        <div style={{ display: 'flex', gap: '16px' }}>
          <span style={{ cursor: 'pointer' }}>API Docs</span>
          <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
          <span style={{ cursor: 'pointer' }}>Security SOC2 Compliance</span>
        </div>
      </footer>

      {/* Modal: Real-world Usage Analytics */}
      {showAnalyticsModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.75)',
          backdropFilter: 'blur(8px)',
          zIndex: 300,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className="glass-panel" style={{ width: '560px', padding: '28px', background: 'rgba(18, 22, 32, 0.96)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={20} style={{ color: '#06b6d4' }} /> Vector Metrics & Usage Analytics
              </h3>
              <button onClick={() => setShowAnalyticsModal(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>✕</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '20px' }}>
              <div style={{ padding: '16px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>Vector Embeddings</span>
                <p style={{ fontSize: '1.4rem', fontWeight: 800, color: '#6366f1', marginTop: '4px' }}>14,280 Tokens</p>
              </div>
              <div style={{ padding: '16px', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>Cross-Modal Accuracy</span>
                <p style={{ fontSize: '1.4rem', fontWeight: 800, color: '#10b981', marginTop: '4px' }}>99.4% Grounding</p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={() => setShowAnalyticsModal(false)} className="gradient-btn">Close Dashboard</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Export Insights */}
      {showExportModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(8px)',
          zIndex: 300,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className="glass-panel" style={{ width: '480px', padding: '28px', background: 'rgba(18, 22, 32, 0.95)' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px' }}>Export Knowledge Report</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginBottom: '20px' }}>
              Export synthesized executive summaries, vector node graphs, and citation indexes for team sharing.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              {['PDF Executive Briefing (Full Report)', 'Markdown Technical Summary', 'JSON Vector Knowledge Graph'].map((fmt, i) => (
                <label key={i} style={{
                  padding: '12px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#fff',
                  fontSize: '0.88rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  cursor: 'pointer'
                }}>
                  <input type="radio" name="fmt" defaultChecked={i === 0} />
                  {fmt}
                </label>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button onClick={() => setShowExportModal(false)} style={{ padding: '8px 16px', borderRadius: '8px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                Cancel
              </button>
              <button onClick={() => setShowExportModal(false)} className="gradient-btn">
                Download Package
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Settings */}
      {showSettingsModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.7)',
          backdropFilter: 'blur(8px)',
          zIndex: 300,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className="glass-panel" style={{ width: '520px', padding: '28px', background: 'rgba(18, 22, 32, 0.95)' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Settings size={20} style={{ color: '#818cf8' }} /> Platform Settings & Model Choice
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase' }}>
                  AI Model Engine
                </label>
                <select style={{
                  width: '100%', marginTop: '6px', padding: '10px', borderRadius: '8px',
                  background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff'
                }}>
                  <option value="gemini-flash">Gemini 1.5 Flash (Ultra Low-Latency)</option>
                  <option value="gemini-pro">Gemini 1.5 Pro (Deep Reasoning & Audio Vision)</option>
                  <option value="local">Local Quantized Edge Model (Private Self-Hosted)</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontWeight: 700, textTransform: 'uppercase' }}>
                  Privacy & Encryption Mode
                </label>
                <div style={{ marginTop: '6px', color: '#34d399', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Shield size={16} /> SOC2 Type II Zero-Retention Encryption Enabled
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button onClick={() => setShowSettingsModal(false)} className="gradient-btn">
                Save & Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
