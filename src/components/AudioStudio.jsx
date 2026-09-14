import React, { useState } from 'react';
import { Play, Pause, Volume2, Mic, Sparkles, FileText, CheckCircle2, RotateCcw, Copy, Share2 } from 'lucide-react';

export default function AudioStudio({ activeDoc }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(14);
  const [copied, setCopied] = useState(false);

  const transcriptParagraphs = [
    { time: "00:00", speaker: "Host (AI Builders)", text: "Welcome everyone to the AI Builders Hackathon 2026! Today we stand on the frontier of real-time intelligent agents." },
    { time: "00:14", speaker: "Keynote Speaker", text: "The primary challenge with traditional LLMs is context degradation and uni-modal isolation. By fusing text, audio spectrograms, and visual frames into continuous cross-attention spaces, OmniMind AI establishes a persistent cognitive memory." },
    { time: "00:45", speaker: "Keynote Speaker", text: "We are moving from passive text generation to proactive multi-agent orchestration. Developers and knowledge workers can now query raw recordings and technical documentation in milliseconds." }
  ];

  const handleCopyTranscript = () => {
    const text = transcriptParagraphs.map(p => `[${p.time}] ${p.speaker}: ${p.text}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '20px', height: 'calc(100vh - 160px)', minHeight: '600px' }}>
      
      {/* Main Studio Area */}
      <div className="glass-panel" style={{
        padding: '28px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        background: 'rgba(15, 18, 26, 0.85)'
      }}>
        {/* Top Title Banner */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#f43f5e', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Multimodal Speech & Audio Synthesis
            </span>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff', marginTop: '4px' }}>
              {activeDoc?.title || "Keynote_Keynote_Audio_Transcript.mp3"}
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={handleCopyTranscript}
              style={{
                padding: '8px 14px',
                borderRadius: '8px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#fff',
                fontSize: '0.82rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              {copied ? <CheckCircle2 size={16} style={{ color: '#10b981' }} /> : <Copy size={16} />}
              {copied ? 'Copied Transcript' : 'Copy Full Text'}
            </button>
          </div>
        </div>

        {/* Audio Waveform Visualization Player */}
        <div style={{
          background: 'rgba(244, 63, 94, 0.05)',
          border: '1px solid rgba(244, 63, 94, 0.2)',
          borderRadius: '16px',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          {/* Animated Waveform Bars */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', height: '60px' }}>
            {[40, 65, 30, 85, 95, 45, 70, 100, 80, 50, 90, 60, 35, 75, 95, 40, 65, 85, 30, 90].map((h, idx) => (
              <div 
                key={idx}
                style={{
                  width: '6px',
                  height: isPlaying ? `${Math.sin(idx + currentTime) * 25 + 35}px` : `${h * 0.5}px`,
                  background: isPlaying ? 'linear-gradient(180deg, #f43f5e, #a855f7)' : 'rgba(244, 63, 94, 0.4)',
                  borderRadius: '4px',
                  transition: 'all 0.15s ease'
                }}
              />
            ))}
          </div>

          {/* Controls Bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
              00:{currentTime < 10 ? `0${currentTime}` : currentTime} / 01:30
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button 
                onClick={() => setCurrentTime(0)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
              >
                <RotateCcw size={18} />
              </button>

              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #f43f5e, #e11d48)',
                  border: 'none',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  boxShadow: '0 0 20px rgba(244, 63, 94, 0.4)'
                }}
              >
                {isPlaying ? <Pause size={22} /> : <Play size={22} style={{ marginLeft: '2px' }} />}
              </button>

              <Volume2 size={20} style={{ color: 'var(--text-muted)' }} />
            </div>

            <span style={{ fontSize: '0.78rem', color: '#f43f5e', fontWeight: 600 }}>
              AI Whisper Transcribed
            </span>
          </div>
        </div>

        {/* Synchronized Transcript View */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1, overflowY: 'auto' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <FileText size={18} style={{ color: '#818cf8' }} />
            Synchronized Audio Transcript
          </h3>

          {transcriptParagraphs.map((item, idx) => (
            <div 
              key={idx}
              style={{
                padding: '16px',
                borderRadius: '12px',
                background: idx === 1 ? 'rgba(99, 102, 241, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                border: idx === 1 ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid rgba(255, 255, 255, 0.06)',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: idx === 1 ? '#818cf8' : '#c7d2fe' }}>
                  {item.speaker}
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)', fontFamily: 'var(--font-mono)' }}>
                  {item.time}
                </span>
              </div>
              <p style={{ color: 'var(--text-main)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>

      </div>

      {/* AI Voice Assistant Studio Controls */}
      <div className="glass-panel" style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        background: 'rgba(18, 22, 32, 0.8)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '14px' }}>
          <Mic size={20} style={{ color: '#f43f5e' }} />
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
            Voice Generator Studio
          </h3>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.45' }}>
          Generate synthetic audio briefings from your project notes or summarize transcripts into natural neural voices.
        </p>

        {/* Voice Selector */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase' }}>
            Select Neural Voice
          </label>
          <select style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: '10px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#fff',
            fontSize: '0.88rem',
            outline: 'none'
          }}>
            <option value="echo">Aura - Energetic Tech (Female)</option>
            <option value="onyx">Nova - Clear Deep (Male)</option>
            <option value="fable">Zephyr - Academic (Neutral)</option>
          </select>
        </div>

        {/* Quick Action Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button style={{
            padding: '12px',
            borderRadius: '10px',
            background: 'rgba(99, 102, 241, 0.15)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            color: '#818cf8',
            fontSize: '0.85rem',
            fontWeight: 600,
            cursor: 'pointer',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Sparkles size={16} /> Generate 60s Audio Briefing
          </button>

          <button style={{
            padding: '12px',
            borderRadius: '10px',
            background: 'rgba(6, 182, 212, 0.15)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            color: '#22d3ee',
            fontSize: '0.85rem',
            fontWeight: 600,
            cursor: 'pointer',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <Mic size={16} /> Record Voice Note & Transcribe
          </button>
        </div>
      </div>

    </div>
  );
}
