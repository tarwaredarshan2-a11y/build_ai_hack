<div align="center">

# 🧠 OmniMind AI
### Enterprise Multimodal Knowledge & Insights Engine

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://w3.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

*Transform PDFs, DOCX files, audio recordings, and images into real-time interactive neural knowledge graphs with grounded RAG.*

[Live Demo](https://github.com/tarwaredarshan2-a11y/build_ai_hack) • [Architecture](#-architecture--key-features) • [Quick Start](#-quick-start) • [Devpost Pitch](#-hackathon-pitch)

---

</div>

## 🌟 Executive Overview

**OmniMind AI** solves critical information overload for developers, researchers, and enterprise teams. Instead of forcing users to manually skim 50-page PDF reports or scrub through 2-hour recorded meetings, **OmniMind AI** maps heterogeneous data modalities into a continuous shared vector embedding space.

It automatically generates **structured mind-maps**, **low-latency cross-modal summaries**, **synthetic audio briefings**, and **grounded RAG conversations with source citations**.

---

## ✨ Key Features

### 📂 1. Multimodal Knowledge Vault
- Drag-and-drop file ingestion supporting **PDF, DOCX, MP3/WAV Audio, PNG/JPG Images, and Code**.
- Real-time vector indexing simulation with auto-generated hashtags, takeaways, and file metrics.
- Fast multi-format search and media category filtering (`ALL | PDF | AUDIO | DOC`).

### 💬 2. Grounded Neural RAG Assistant
- Context-locked AI Assistant with an explicit **Active Document Dropdown Selector**.
- Switch seamlessly between querying a **single specific PDF** vs. synthesizing answers across the **entire multi-file repository**.
- Grounded responses equipped with **inline file citation highlights**.

### 🕸️ 3. Interactive SVG Knowledge Graph
- Dynamic 2D SVG canvas displaying connected concept nodes and cross-modal edges.
- **Concept Inspector Panel**: Inspect node relationships, category groups, and AI reasoning.
- Interactive category filter chips (`Core`, `Model`, `Hardware`, `Storage`, `Audio`, `UI`).

### 🎙️ 4. Audio & Voice Synthesis Studio
- Animated waveform audio player synchronized with line-by-line speaker transcript highlighting.
- **Neural Voice Generator Studio**: Synthesize 60-second audio briefings using neural voices (*Aura*, *Nova*, *Zephyr*).

### 📊 5. Enterprise SaaS Operations
- Workspace switcher (`Enterprise R&D Team`, `Product Strategy Hub`, `Personal Private Vault`).
- **Analytics Modal**: Monitor vector token usage (14,280 tokens) and grounding precision metrics (99.4%).
- SOC2 Type II Zero-Retention security indicators and model configuration options (Gemini Flash / Pro / Edge).

---

## 🛠️ Tech Stack & Architecture

```mermaid
graph TD
    A[Raw Media Ingestion: PDF, Audio, Images] --> B[Multimodal Vector Vault]
    B --> C[Grounded Neural RAG Engine]
    B --> D[SVG Knowledge Graph Generator]
    B --> E[Synchronized Speech Studio]
    C --> F[Grounded Q&A with Citation Badges]
    D --> G[Interactive Concept Inspector]
    E --> H[Audio Waveform & Transcript Sync]
```

- **Frontend & Core**: React 18, Vite 8.3
- **Design System**: Vanilla Glassmorphic CSS, Plus Jakarta Sans, JetBrains Mono
- **Icons & Micro-interactions**: `lucide-react`, `canvas-confetti`

---

## ⚡ Quick Start

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/tarwaredarshan2-a11y/build_ai_hack.git

# 2. Navigate to project directory
cd build_ai_hack

# 3. Install dependencies
npm install

# 4. Start local development server
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or `http://localhost:5174`).

---

## 🏆 Hackathon Pitch

> **Problem**: Professionals spend up to 20% of their working hours searching for fragmented information buried inside PDFs and recorded Zoom meetings.
> 
> **Solution**: OmniMind AI turns raw files into an interactive visual graph and grounded Q&A engine, allowing teams to explore insights in seconds.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <sub>Built with ❤️ for the AI Builders Hackathon 2026 by <b>Darshan Tarware</b></sub>
</div>
