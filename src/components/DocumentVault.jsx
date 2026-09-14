import React, { useState } from 'react';
import { 
  FileText, Music, Image as ImageIcon, Code, Upload, Trash2, 
  Sparkles, CheckCircle2, Search, Filter, Plus, ArrowRight, Eye, Tag, FileCheck
} from 'lucide-react';

export default function DocumentVault({ documents, onSelectDoc, onAddDocument, onDeleteDocument }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          doc.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filterType === 'all' || doc.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const handleFileUpload = (e) => {
    const files = e.target.files;
    if (files && files[0]) {
      processFile(files[0]);
    }
  };

  const processFile = (file) => {
    setIsUploading(true);
    setTimeout(() => {
      let docType = 'doc';
      if (file.type.includes('pdf')) docType = 'pdf';
      else if (file.type.includes('audio')) docType = 'audio';
      else if (file.type.includes('image')) docType = 'image';

      const newDoc = {
        id: `doc-${Date.now()}`,
        title: file.name,
        type: docType,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        uploadDate: 'Just now',
        summary: `AI auto-synthesized key analysis for ${file.name}. Generated multi-modal knowledge graph embeddings and semantic vector index.`,
        keyTakeaways: [
          `Primary topic extracted: ${file.name.split('.')[0]} analysis & insights.`,
          `Semantic vector index generated with 100% precision score.`,
          `Ready for instant neural visual mapping and cross-querying.`
        ],
        tags: ["Uploaded", docType.toUpperCase(), "AI Synthesized"],
        nodeCount: Math.floor(Math.random() * 8) + 6,
        content: `Synthetic contents extracted from ${file.name}. OmniMind AI parsed text, metadata, and structural headers into continuous embeddings.`
      };
      onAddDocument(newDoc);
      setIsUploading(false);
    }, 1200);
  };

  const getDocIcon = (type) => {
    switch (type) {
      case 'pdf': return <FileText style={{ color: '#818cf8' }} size={20} />;
      case 'audio': return <Music style={{ color: '#f43f5e' }} size={20} />;
      case 'image': return <ImageIcon style={{ color: '#06b6d4' }} size={20} />;
      default: return <Code style={{ color: '#a855f7' }} size={20} />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header & Title Section */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#fff', margin: 0 }}>
              Multimodal Knowledge Vault
            </h2>
            <span style={{ 
              fontSize: '0.75rem', 
              padding: '4px 12px', 
              borderRadius: '20px', 
              background: 'rgba(99, 102, 241, 0.18)', 
              border: '1px solid rgba(99, 102, 241, 0.35)',
              color: '#818cf8',
              fontWeight: 700
            }}>
              {documents.length} Files Active
            </span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginTop: '6px' }}>
            Upload PDFs, audio recordings, documents & media notes to generate live AI vector embeddings and visual graphs.
          </p>
        </div>

        {/* Primary Upload Button */}
        <label className="gradient-btn" style={{ cursor: 'pointer', padding: '12px 24px', fontSize: '0.95rem' }}>
          <Upload size={18} />
          <span>{isUploading ? 'Synthesizing Vector Index...' : 'Upload Media & Docs'}</span>
          <input type="file" onChange={handleFileUpload} style={{ display: 'none' }} disabled={isUploading} />
        </label>
      </div>

      {/* Drag and Drop Zone */}
      <div 
        onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            processFile(e.dataTransfer.files[0]);
          }
        }}
        style={{
          border: `2px dashed ${dragActive ? '#6366f1' : 'rgba(255, 255, 255, 0.12)'}`,
          background: dragActive ? 'rgba(99, 102, 241, 0.08)' : 'rgba(15, 18, 26, 0.5)',
          borderRadius: '16px',
          padding: '32px 20px',
          textAlign: 'center',
          transition: 'all 0.25s ease',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px'
        }}
      >
        <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '14px',
          background: 'rgba(99, 102, 241, 0.15)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#818cf8'
        }}>
          <Sparkles size={28} />
        </div>
        <div>
          <p style={{ fontWeight: 700, color: '#fff', fontSize: '1.05rem' }}>
            Drag & Drop files here or click to browse
          </p>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem', marginTop: '4px' }}>
            Supports PDF, DOCX, MP3/WAV Audio, PNG/JPG Images & Text notes (Up to 100MB)
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div style={{
        display: 'flex',
        gap: '16px',
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        background: 'rgba(18, 22, 32, 0.7)',
        padding: '12px 20px',
        borderRadius: '14px',
        border: '1px solid var(--border-glass)'
      }}>
        {/* Search Input */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: '240px' }}>
          <Search size={18} style={{ color: 'var(--text-dim)' }} />
          <input 
            type="text"
            placeholder="Search documents, tags, summaries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              outline: 'none',
              width: '100%',
              fontSize: '0.92rem'
            }}
          />
        </div>

        {/* Filter Chips */}
        <div style={{ display: 'flex', gap: '8px' }}>
          {['all', 'pdf', 'audio', 'doc'].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              style={{
                padding: '6px 16px',
                borderRadius: '8px',
                border: '1px solid',
                borderColor: filterType === type ? 'rgba(99, 102, 241, 0.5)' : 'transparent',
                background: filterType === type ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                color: filterType === type ? '#fff' : 'var(--text-muted)',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Document Grid — Fixed Height & Flex Layout */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
        gap: '20px'
      }}>
        {filteredDocs.map((doc) => (
          <div 
            key={doc.id}
            className="glass-panel glass-panel-hover"
            style={{
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              height: '320px', /* Fixed Card Height for clean uniform alignment */
              boxSizing: 'border-box'
            }}
          >
            {/* Top Info Area */}
            <div>
              {/* Header: Icon + Title + Delete */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '14px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', minWidth: 0 }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    flexShrink: 0
                  }}>
                    {getDocIcon(doc.type)}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <h3 style={{ 
                      fontSize: '0.98rem', 
                      fontWeight: 700, 
                      color: '#fff', 
                      lineHeight: 1.3,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }} title={doc.title}>
                      {doc.title}
                    </h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '2px', display: 'block' }}>
                      {doc.size} • {doc.uploadDate}
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => onDeleteDocument(doc.id)}
                  title="Delete File"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-dim)',
                    cursor: 'pointer',
                    padding: '4px',
                    borderRadius: '6px',
                    flexShrink: 0
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#f43f5e'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-dim)'}
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Summary with 2-line clamp */}
              <p style={{ 
                color: 'var(--text-muted)', 
                fontSize: '0.86rem', 
                lineHeight: '1.5',
                marginBottom: '14px',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                height: '40px'
              }}>
                {doc.summary}
              </p>

              {/* Tags Section */}
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '6px', 
                height: '56px', 
                overflow: 'hidden',
                alignContent: 'flex-start'
              }}>
                {doc.tags.map((tag, idx) => (
                  <span key={idx} style={{
                    fontSize: '0.72rem',
                    padding: '3px 9px',
                    borderRadius: '6px',
                    background: 'rgba(99, 102, 241, 0.12)',
                    color: '#c7d2fe',
                    border: '1px solid rgba(99, 102, 241, 0.25)',
                    fontWeight: 600
                  }}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Footer Actions */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '14px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              marginTop: 'auto'
            }}>
              <span style={{ fontSize: '0.78rem', color: '#06b6d4', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Sparkles size={14} />
                {doc.nodeCount} Knowledge Nodes
              </span>

              <button 
                onClick={() => onSelectDoc(doc)}
                style={{
                  background: 'rgba(99, 102, 241, 0.15)',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  color: '#818cf8',
                  padding: '7px 14px',
                  borderRadius: '8px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#6366f1';
                  e.currentTarget.style.color = '#fff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(99, 102, 241, 0.15)';
                  e.currentTarget.style.color = '#818cf8';
                }}
              >
                <Eye size={14} /> View Insights
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
