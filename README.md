# OmniMind AI UI prototype

OmniMind AI is a React interface prototype for exploring a multimodal knowledge workspace. It was created for a hackathon and demonstrates how a document vault, chat panel, concept graph, audio panel, and project-pitch screen could fit into one application.

## What works in this prototype

- Navigate between the vault, chat, graph, audio, and submission screens.
- Search and filter the sample document list, select a document, and remove it from the in-memory list.
- Add a file through the upload control or drop zone to see a generated sample entry and graph node.
- Browse and select nodes in a small SVG concept graph.
- Try scripted chat responses based on a few keywords and the sample document metadata.
- Copy the sample transcript or project pitch to the clipboard.

## Important limitations

This is a front-end demonstration, not a connected AI product. It has no backend, model/API integration, authentication, persistence, or real document processing. Selecting a file does not upload, parse, transcribe, or analyze its contents: the UI creates placeholder metadata from the file name. Chat responses and the graph use hard-coded sample data. The audio screen animates controls and displays a fixed transcript; it does not play audio or synthesize speech. Metrics, security indicators, and submission status are illustrative UI values, not verified measurements or external service results.

Do not upload sensitive files. The current UI does not send files to a server, but it also does not provide production-grade data handling or privacy controls.

## Technology

- React 19
- Vite 8
- JavaScript and CSS
- `lucide-react` icons and `canvas-confetti` visual effect

## Requirements

- Node.js 20.19 or newer, or 22.12 or newer
- npm

These Node.js versions follow the Vite version in the lockfile.

## Run locally

```bash
git clone https://github.com/tarwaredarshan2-a11y/build_ai_hack.git
cd build_ai_hack
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Checks

```bash
npm run lint
npm run build
```

There is currently no automated test script. The project has no server-side setup or environment variables.
GitHub Actions runs the lint and build checks on pull requests and pushes to `main`.

## License

This repository does not currently include a license file. Permission to reuse or distribute the code has therefore not been specified.
