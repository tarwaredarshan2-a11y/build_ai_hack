export const INITIAL_DOCUMENTS = [
  {
    id: "doc-1",
    title: "Multimodal AI Architecture Whitepaper 2026.pdf",
    type: "pdf",
    size: "2.4 MB",
    uploadDate: "Just now",
    summary: "Explores state-of-the-art vision-language-audio transformers with cross-attention fusion layers and real-time streaming inference models.",
    keyTakeaways: [
      "Cross-modal attention layers achieve 94.2% accuracy in cross-lingual audio-to-image synthesis.",
      "Quantized low-latency models run locally at 60 FPS on edge hardware.",
      "Unified vector spaces allow direct querying across image pixels, sound spectrograms, and textual tokens."
    ],
    tags: ["Artificial Intelligence", "Deep Learning", "Architecture", "Multimodal"],
    nodeCount: 14,
    content: `Multimodal artificial intelligence represents a paradigm shift from isolated uni-modal models to unified cognitive architectures capable of simultaneously understanding text, vision, speech, and structured telemetry. By mapping heterogeneous data modalities into a continuous shared vector embedding space, modern multimodal transformers eliminate traditional modality-silo bottlenecks.`
  },
  {
    id: "doc-2",
    title: "Hackathon Pitch & Product Strategy.docx",
    type: "doc",
    size: "850 KB",
    uploadDate: "10 mins ago",
    summary: "Go-to-market plan, product differentiation, pitch deck outline, and user persona analysis for OmniMind AI.",
    keyTakeaways: [
      "Target Market: Developers, Researchers, Content Creators, and Enterprise Knowledge Workers.",
      "Unique Selling Proposition: Zero-latency local multimodal knowledge synthesis with automatic interactive visual graphs.",
      "Revenue Model: Freemium tier with self-hosted enterprise privacy plugins."
    ],
    tags: ["Product", "Pitch Deck", "Strategy", "Hackathon"],
    nodeCount: 8,
    content: `OmniMind AI revolutionizes personal and team knowledge management. Instead of manually skimming hundreds of pages of documentation or scrubbing through hours of video recordings, users receive instant synthesized executive briefings, structured mind-maps, and conversational visual discovery engines.`
  },
  {
    id: "doc-3",
    title: "Keynote_Keynote_Audio_Transcript.mp3",
    type: "audio",
    size: "14.1 MB",
    uploadDate: "1 hour ago",
    summary: "Full audio recording and AI transcription of the opening keynote on Next-Gen Generative AI Workflows.",
    keyTakeaways: [
      "Generative workflows are moving from passive text generation to proactive multi-agent orchestration.",
      "Autonomous agents require structured graph-based memory to prevent context decay.",
      "Speed of iteration and rich UI visualization are the primary differentiators for modern AI software."
    ],
    tags: ["Keynote", "Audio", "Agentic Workflows"],
    nodeCount: 10,
    content: `Welcome everyone to the AI Builders Hackathon 2026! Today we stand on the frontier of real-time intelligent agents. The hackathon challenge is simple: build tools that amplify human intellect, break down complex multi-format information, and ship delight.`
  }
];

export const INITIAL_GRAPH_NODES = [
  { id: 1, label: "Multimodal AI Architecture", group: "Core", x: 250, y: 150, color: "#6366f1", desc: "Unified transformer backbone for text, audio, and visual inputs." },
  { id: 2, label: "Cross-Modal Attention", group: "Model", x: 120, y: 280, color: "#06b6d4", desc: "Seamless alignment between text tokens and video frames." },
  { id: 3, label: "Edge Quantization", group: "Hardware", x: 380, y: 290, color: "#10b981", desc: "Sub-50ms inference on local consumer devices." },
  { id: 4, label: "Graph-Based Memory", group: "Storage", x: 500, y: 160, color: "#a855f7", desc: "Persistent knowledge storage for autonomous agentic workflows." },
  { id: 5, label: "Real-time Voice Synthesis", group: "Audio", x: 250, y: 390, color: "#f43f5e", desc: "Low-latency streaming speech generation with tone adaptation." },
  { id: 6, label: "Visual Knowledge Canvas", group: "UI", x: 620, y: 300, color: "#f59e0b", desc: "Interactive node graph mapping concepts dynamically." }
];

export const INITIAL_GRAPH_EDGES = [
  { from: 1, to: 2, label: "Enables" },
  { from: 1, to: 3, label: "Optimizes" },
  { from: 1, to: 4, label: "Persists to" },
  { from: 2, to: 5, label: "Drives" },
  { from: 4, to: 6, label: "Visualizes in" },
  { from: 3, to: 5, label: "Accelerates" }
];

export const INITIAL_CHAT_MESSAGES = [
  {
    id: "m-1",
    sender: "ai",
    text: "Hello! I am **OmniMind AI**, your multimodal knowledge synthesis assistant. I have processed your documents, transcripts, and notes. Ask me anything or request a summary, flashcards, or visual map!",
    timestamp: "18:58",
    sources: []
  }
];
