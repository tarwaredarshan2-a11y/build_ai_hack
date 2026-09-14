import React, { useState } from 'react';
import { Network, Plus, Info, RefreshCw, ZoomIn, ZoomOut, Layers, Sparkles } from 'lucide-react';

export default function KnowledgeGraph({ nodes, edges, onSelectNode }) {
  const [selectedNode, setSelectedNode] = useState(nodes[0]);
  const [activeFilter, setActiveFilter] = useState('All');

  const groups = ['All', ...new Set(nodes.map(n => n.group))];

  const filteredNodes = activeFilter === 'All' 
    ? nodes 
    : nodes.filter(n => n.group === activeFilter);

  const handleNodeClick = (node) => {
    setSelectedNode(node);
    if (onSelectNode) onSelectNode(node);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '20px', height: 'calc(100vh - 160px)', minHeight: '600px' }}>
      
      {/* Interactive Visual Canvas */}
      <div className="glass-panel" style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        background: 'rgba(11, 14, 22, 0.9)'
      }}>
        {/* Graph Header / Toolbar */}
        <div style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border-glass)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'rgba(18, 22, 32, 0.6)',
          zIndex: 10
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Network size={22} style={{ color: '#06b6d4' }} />
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>
                Neural Multimodal Graph Engine
              </h3>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {filteredNodes.length} Active Concept Nodes • {edges.length} Cross Links
              </span>
            </div>
          </div>

          {/* Group Filter Chips */}
          <div style={{ display: 'flex', gap: '6px' }}>
            {groups.map(grp => (
              <button
                key={grp}
                onClick={() => setActiveFilter(grp)}
                style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: '1px solid',
                  borderColor: activeFilter === grp ? 'rgba(6, 182, 212, 0.5)' : 'transparent',
                  background: activeFilter === grp ? 'rgba(6, 182, 212, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                  color: activeFilter === grp ? '#fff' : 'var(--text-muted)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {grp}
              </button>
            ))}
          </div>
        </div>

        {/* SVG Canvas Area */}
        <div style={{ flex: 1, position: 'relative', width: '100%', height: '100%' }}>
          <svg style={{ width: '100%', height: '100%' }}>
            {/* Grid Pattern Background */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.03)" strokeWidth="1" />
              </pattern>
              <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Render Edges */}
            {edges.map((edge, idx) => {
              const source = nodes.find(n => n.id === edge.from);
              const target = nodes.find(n => n.id === edge.to);
              if (!source || !target) return null;

              const isConnected = selectedNode && (edge.from === selectedNode.id || edge.to === selectedNode.id);

              return (
                <g key={idx}>
                  <line 
                    x1={source.x} 
                    y1={source.y} 
                    x2={target.x} 
                    y2={target.y}
                    stroke={isConnected ? '#06b6d4' : 'url(#edgeGrad)'} 
                    strokeWidth={isConnected ? 2.5 : 1.5}
                    strokeDasharray={isConnected ? 'none' : '4 4'}
                    opacity={isConnected ? 1 : 0.4}
                  />
                  {/* Edge Label */}
                  <text 
                    x={(source.x + target.x) / 2} 
                    y={(source.y + target.y) / 2 - 6} 
                    fill="rgba(255, 255, 255, 0.4)" 
                    fontSize="10" 
                    textAnchor="middle"
                    fontWeight="500"
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {/* Render Nodes */}
            {filteredNodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;

              return (
                <g 
                  key={node.id} 
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => handleNodeClick(node)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Glowing Ring */}
                  {isSelected && (
                    <circle 
                      r="32" 
                      fill="none" 
                      stroke={node.color} 
                      strokeWidth="2" 
                      opacity="0.8"
                      style={{ filter: `drop-shadow(0 0 10px ${node.color})` }} 
                    />
                  )}

                  {/* Main Node Circle */}
                  <circle 
                    r="22" 
                    fill={node.color} 
                    opacity={isSelected ? 1 : 0.85}
                    style={{ transition: 'all 0.2s ease' }}
                  />

                  {/* Inner Accent */}
                  <circle r="8" fill="#ffffff" opacity="0.9" />

                  {/* Text Label */}
                  <text 
                    y="38" 
                    fill={isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.75)'} 
                    fontSize="12" 
                    fontWeight={isSelected ? '700' : '500'} 
                    textAnchor="middle"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Hint Overlay */}
          <div style={{
            position: 'absolute',
            bottom: '16px',
            left: '16px',
            background: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(8px)',
            padding: '8px 14px',
            borderRadius: '8px',
            fontSize: '0.78rem',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}>
            <Sparkles size={14} style={{ color: '#f59e0b' }} />
            Click on nodes to inspect cross-modal connections & AI reasoning
          </div>
        </div>
      </div>

      {/* Node Inspector Panel */}
      <div className="glass-panel" style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        background: 'rgba(18, 22, 32, 0.8)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '14px' }}>
          <Info size={18} style={{ color: '#818cf8' }} />
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>
            Concept Inspector
          </h3>
        </div>

        {selectedNode ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Header pill */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                fontSize: '0.75rem',
                padding: '4px 10px',
                borderRadius: '6px',
                background: selectedNode.color + '25',
                color: selectedNode.color,
                border: `1px solid ${selectedNode.color}60`,
                fontWeight: 700
              }}>
                {selectedNode.group}
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                ID: node-{selectedNode.id}
              </span>
            </div>

            <div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>
                {selectedNode.label}
              </h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                {selectedNode.desc}
              </p>
            </div>

            {/* Direct Edges */}
            <div>
              <h5 style={{ fontSize: '0.82rem', fontWeight: 700, color: '#c7d2fe', textTransform: 'uppercase', marginBottom: '10px' }}>
                Linked Knowledge Nodes
              </h5>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {edges
                  .filter(e => e.from === selectedNode.id || e.to === selectedNode.id)
                  .map((e, idx) => {
                    const targetId = e.from === selectedNode.id ? e.to : e.from;
                    const targetNode = nodes.find(n => n.id === targetId);
                    return (
                      <div key={idx} style={{
                        padding: '10px 12px',
                        borderRadius: '8px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <span style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 600 }}>
                          {targetNode?.label}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: '#06b6d4', fontWeight: 600 }}>
                          {e.label}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Action */}
            <button className="gradient-btn" style={{ width: '100%', justifyContent: 'center', marginTop: '12px' }}>
              Query AI on {selectedNode.label}
            </button>
          </div>
        ) : (
          <p style={{ color: 'var(--text-dim)', fontSize: '0.85rem' }}>Select a node in the visual map to inspect details.</p>
        )}
      </div>

    </div>
  );
}
