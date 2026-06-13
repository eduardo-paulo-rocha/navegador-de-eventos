# Quickstart: Navegador de Eventos RPG

**Date**: 2026-06-13

## Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- A local HTTP server for development (e.g., `npx serve`, VS Code Live Server, Python `http.server`)

## Project Structure

```
navegador-de-eventos/
├── index.html              # Entry point
├── manifest.json           # PWA manifest
├── sw.js                   # Service Worker (Workbox precache)
├── css/
│   ├── variables.css       # Design tokens (colors, fonts, spacing)
│   ├── reset.css           # Minimal CSS reset
│   ├── layout.css          # App shell layout
│   └── components.css      # UI component styles
├── js/
│   ├── app.js              # Entry: SW registration, init, router start
│   ├── data/
│   │   ├── db.js           # Dexie instance & schema definition
│   │   ├── event-store.js  # Data access layer (CRUD + queries)
│   │   ├── event-validator.js # Validation rules
│   │   ├── csv-parser.js   # Seed CSV parser
│   │   └── seed.js         # Seed logic (parse CSV + populate DB)
│   ├── ui/
│   │   ├── router.js       # Hash-based SPA router
│   │   ├── views/
│   │   │   ├── event-list.js     # List view with filters
│   │   │   ├── event-detail.js   # Detail view (full event)
│   │   │   ├── event-form.js     # Create/edit form
│   │   │   └── settings.js       # Export/import view
│   │   └── components/
│   │       ├── filter-panel.js   # Filter controls
│   │       ├── event-card.js     # Single event row/card
│   │       ├── modal.js          # Confirmation modal
│   │       └── toast.js          # Feedback notifications
│   └── lib/
│       └── dexie.min.mjs   # Dexie.js (vendored ES module)
├── data/
│   └── eventos.csv         # Seed data
├── assets/
│   ├── icons/              # PWA icons (192x192, 512x512)
│   └── fonts/              # Self-hosted font files (offline)
└── specs/                  # Design documentation (this directory)
```

## Running Locally

```bash
# Option 1: npx serve (Node.js required)
npx serve .

# Option 2: Python
python -m http.server 8080

# Option 3: VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

Then open `http://localhost:8080` (or the port shown).

## Development Workflow

1. Edit files directly — no build step needed
2. Refresh browser to see changes (Service Worker will skip cache in dev)
3. For Service Worker testing, use Chrome DevTools → Application → Service Workers → "Update on reload"

## Generating PWA Precache (one-time or after adding new files)

```bash
# Install Workbox CLI globally (one-time)
npm install -g workbox-cli

# Generate precache manifest
workbox generateSW workbox-config.js
```

The `workbox-config.js` will be created during implementation with the correct glob patterns.

## Key Design Decisions

- **No build system**: All JS uses native ES modules (`import`/`export`)
- **No framework**: DOM manipulation via vanilla JS (createElement, template literals)
- **IndexedDB via Dexie.js**: Persistent storage that survives sessions
- **Offline-first**: All assets precached by Service Worker on first visit
- **Theme**: Dark nautical/RPG aesthetic with gold accents (non-generic)
