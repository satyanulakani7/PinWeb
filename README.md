# PinDown

A modern web application for downloading publicly accessible Pinterest videos.

**Paste → Preview → Download**

## Architecture

```
PinDown
├── frontend/     # React + Vite + TypeScript
├── backend/      # Node.js + Express + TypeScript
├── shared/       # Shared types and utilities
├── README.md
├── TECH_STACK.md
└── .env.example
```

## Quick Start

### Prerequisites
- Node.js 18+
- npm
- FFmpeg (for media processing)

### Development

```bash
# Install dependencies
cd frontend && npm install
cd ../backend && npm install

# Start backend
cd backend && npm run dev

# Start frontend (separate terminal)
cd frontend && npm run dev
```

### Environment Variables

Copy `.env.example` to `backend/.env` and configure as needed.

## Tech Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express.js, TypeScript
- **Validation**: Zod
- **Logging**: Pino
- **Media**: FFmpeg
- **Testing**: Vitest, Playwright

## Legal Notice

This tool is intended for downloading publicly accessible content that you have permission to download or reuse. Downloading or reusing content may be subject to copyright law and platform terms of service. Not all Pinterest content is free to reuse.

© 2026 PinDown
