# Chat Bot (React + Vite)

A minimal chat interface powered by Google Generative Language (Gemini) APIs, built with React 19 and Vite. Ask a question, get an answer.

## Features

- **Simple UI**: One input, one answer panel
- **Gemini API**: Calls `gemini-2.0-flash:generateContent`
- **Axios** for HTTP requests
- **Vite** dev server with fast HMR
- **Tailwind CSS** styling (via `@tailwindcss/vite`)

## Tech Stack

- React 19, Vite 6
- Tailwind CSS 4
- Axios

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A Google Generative Language API key with access to Gemini models
  - Get a key from Google AI Studio

### Environment Variables

Create a `.env` in the project root:

```
VITE_API_KEY=YOUR_GOOGLE_API_KEY
```

Vite exposes variables that start with `VITE_` to the client. Do not commit real keys to public repos.

### Install

```bash
npm install
```

### Run (Development)

```bash
npm run dev
```

The terminal will print a local URL (usually `http://localhost:5173`). Open it in your browser.

### Build (Production)

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
.
├── public/
├── src/
│   └── App.jsx            # Main chat component
├── index.html
├── vite.config.js
├── package.json
├── .env                   # Not committed; contains VITE_API_KEY
└── README.md
```

## How It Works

`src/App.jsx` reads `VITE_API_KEY` and posts user input to:

```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=YOUR_KEY
```

The response text is lightly cleaned to remove markdown formatting before rendering.

## Troubleshooting

- **404 on `http://localhost:5173/`**
  - Ensure the dev server is running: `npm run dev` and use the exact URL printed by Vite
  - Check nothing else is using port 5173; try `npm run dev -- --port 5174`
  - If running in the background previously, stop old processes and start fresh in the foreground
- **API errors or empty answers**
  - Verify your `.env` has a valid `VITE_API_KEY`
  - Restart the dev server after changing `.env`
  - Confirm your key has access to Gemini and you are not rate-limited
- **Environment variable not found**
  - Vars must be prefixed with `VITE_` to be exposed to the client

## Security

- Never commit real API keys. Use `.env` locally and deployment secrets in production.

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm run lint` — run ESLint

## Deployment

Any static host that serves the `dist/` output will work (e.g., Netlify, Vercel, GitHub Pages with static export). Build with `npm run build` and deploy the `dist/` folder. For GitHub Pages, configure your host to serve from `dist/` and ensure client-side routing is not required.

## License

MIT
