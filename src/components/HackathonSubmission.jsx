import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, Sparkles, Copy, CheckCircle2, Rocket, Share2, 
  Lightbulb, ExternalLink, Code2, Users, Star, Award
} from 'lucide-react';

export default function HackathonSubmission({ documents, graphNodes }) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const projectDetails = {
    name: "OmniMind AI — Multimodal Knowledge & Insights Hub",
    tagline: "Transform multi-format media, PDFs & audio into real-time interactive neural knowledge graphs.",
    description: `OmniMind AI solves information overload for hackathon builders, researchers, and developers. By fusing vision, speech transcripts, and technical documentation into a continuous vector space, OmniMind AI automatically generates structured mind-maps, low-latency cross-modal summaries, and conversational grounding.`,
    techStack: ["React 18", "Vite", "Lucide React", "Canvas Confetti", "CSS Glassmorphic Design", "SVG Knowledge Graph Engine", "Multimodal Transformers"],
    keyFeatures: [
      "⚡ Real-Time Multimodal Vault (PDFs, Audio Transcripts, Images)",
      "🕸️ Interactive Vector Concept Graph with live node inspection",
      "💬 Neural Chat Assistant with inline source citation highlights",
      "🎙️ Synchronized Audio Studio with AI speech synthesis and playback"
    ]
  };

  const handleTriggerConfetti = () => {
    setSubmitted(true);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleCopySummary = () => {
    const text = `# ${projectDetails.name}\n${projectDetails.tagline}\n\n## Tech Stack\n${projectDetails.techStack.join(', ')}\n\n## Key Features\n${projectDetails.keyFeatures.join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Top Banner */}
      <div className="glass-panel" style={{
        padding: '32px',
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(6, 182, 212, 0.1) 100%)',
        borderColor: 'rgba(99, 102, 241, 0.3)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <Trophy style={{ color: '#f59e0b' }} size={24} />
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '1px' }}>
              AI Builders Hackathon Ready
            </span>
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff' }}>
            {projectDetails.name}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '6px', maxWidth: '650px' }}>
            {projectDetails.tagline}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            onClick={handleCopySummary}
            style={{
              padding: '12px 20px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#fff',
              fontWeight: 600,
              fontSize: '0.9rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {copied ? <CheckCircle2 size={18} style={{ color: '#10b981' }} /> : <Copy size={18} />}
            {copied ? 'Copied Pitch' : 'Copy Pitch Summary'}
          </button>

          <button 
            onClick={handleTriggerConfetti}
            className="gradient-btn"
            style={{ padding: '12px 24px', fontSize: '0.95rem' }}
          >
            <Rocket size={18} />
            {submitted ? 'Project Ready to Submit!' : 'Submit to Hackathon'}
          </button>
        </div>
      </div>

      {/* Grid Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        
        {/* Readiness Card */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <Award size={22} style={{ color: '#10b981' }} />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>Hackathon Readiness</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Project Name & Overview:</span>
              <span style={{ color: '#34d399', fontWeight: 700 }}>Complete ✓</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Processed Documents:</span>
              <span style={{ color: '#fff', fontWeight: 700 }}>{documents.length} Files</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Graph Nodes Mapped:</span>
              <span style={{ color: '#06b6d4', fontWeight: 700 }}>{graphNodes.length} Nodes</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Interactive UI Polish:</span>
              <span style={{ color: '#c084fc', fontWeight: 700 }}>100% Glassmorphism</span>
            </div>
          </div>
        </div>

        {/* Tech Stack Card */}
        <div className="glass-panel" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
            <Code2 size={22} style={{ color: '#6366f1' }} />
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>Technology Stack</h3>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {projectDetails.techStack.map((tech, i) => (
              <span key={i} style={{
                fontSize: '0.8rem',
                padding: '6px 12px',
                borderRadius: '8px',
                background: 'rgba(99, 102, 241, 0.12)',
                color: '#c7d2fe',
                border: '1px solid rgba(99, 102, 241, 0.25)',
                fontWeight: 600
              }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Full Description & Features */}
      <div className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Star size={20} style={{ color: '#f59e0b' }} />
          Key Differentiators & Highlights
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {projectDetails.keyFeatures.map((feat, i) => (
            <div key={i} style={{
              padding: '16px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#fff',
              fontSize: '0.92rem',
              fontWeight: 600
            }}>
              {feat}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
