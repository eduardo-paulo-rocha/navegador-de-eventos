# Contracts: Navegador de Eventos RPG

**Date**: 2026-06-13 | **Spec**: [spec.md](spec.md)

## Overview

This application has no external API (no backend). The "contracts" document the internal module interfaces that define how the UI layer interacts with the data access layer. These serve as the implementation contract for task decomposition.

## Module: EventStore (data/event-store.js)

The data access layer wrapping Dexie.js operations.

### Interface

```javascript
/**
 * Initialize the database. Seeds data on first run.
 * @returns {Promise<void>}
 */
async function init()

/**
 * Get events matching the given filters. Returns active events by default.
 * @param {EventFilter} filters
 * @returns {Promise<Evento[]>}
 */
async function queryEvents(filters)

/**
 * Get a single event by ID.
 * @param {number} id
 * @returns {Promise<Evento|undefined>}
 */
async function getById(id)

/**
 * Create a new event. Returns the generated ID.
 * @param {EventInput} data - All fields except id
 * @returns {Promise<number>} - The new event's ID
 * @throws {ValidationError} if input is invalid
 */
async function create(data)

/**
 * Update an existing event.
 * @param {number} id
 * @param {EventInput} data - Fields to update
 * @returns {Promise<void>}
 * @throws {ValidationError} if input is invalid
 * @throws {NotFoundError} if id doesn't exist
 */
async function update(id, data)

/**
 * Toggle the active status of an event.
 * @param {number} id
 * @param {boolean} ativo
 * @returns {Promise<void>}
 */
async function setAtivo(id, ativo)

/**
 * Permanently delete an event.
 * @param {number} id
 * @returns {Promise<void>}
 */
async function remove(id)

/**
 * Get all distinct categories from existing events.
 * @returns {Promise<string[]>}
 */
async function getCategories()

/**
 * Export all events as JSON string.
 * @returns {Promise<string>} - JSON string with export schema
 */
async function exportData()

/**
 * Import events from JSON string. Upserts by ID.
 * @param {string} json - JSON string matching export schema
 * @returns {Promise<{added: number, updated: number}>}
 * @throws {ImportError} if JSON is invalid or schema doesn't match
 */
async function importData(json)
```

### Types

```typescript
// For documentation purposes only (app uses vanilla JS)

interface Evento {
  id: number;
  grau: number;          // 1–12
  tipo: 'Sorte' | 'Revés';
  nome: string;
  categoria: string;
  descricao: string;
  ativo: boolean;
}

interface EventInput {
  grau: number;
  tipo: 'Sorte' | 'Revés';
  nome: string;
  categoria: string;
  descricao: string;
}

interface EventFilter {
  grauMin?: number;      // default: 1
  grauMax?: number;      // default: 12
  tipo?: 'Sorte' | 'Revés' | null;  // null = both
  categorias?: string[]; // empty = all
  texto?: string;        // searches in nome + descricao (case-insensitive)
  ativo?: boolean;       // default: true (only active)
}
```

## Module: EventValidator (data/event-validator.js)

### Interface

```javascript
/**
 * Validate event input data. Returns array of errors (empty if valid).
 * @param {EventInput} data
 * @returns {ValidationResult}
 */
function validate(data)

// Returns:
// { valid: boolean, errors: Array<{ field: string, message: string }> }
```

## Module: Router (ui/router.js)

Hash-based SPA routing. No external library.

### Routes

| Hash | View | Description |
|------|------|-------------|
| `#/` or `#/eventos` | Lista de Eventos | Default view with filters |
| `#/eventos/novo` | Formulário de Criação | Create new event |
| `#/eventos/:id` | Visualização Detalhada | Full event details |
| `#/eventos/:id/editar` | Formulário de Edição | Edit existing event |
| `#/configuracoes` | Configurações | Export/Import data |

## Module: App Entry (app.js)

### Lifecycle

```
1. Register Service Worker
2. Initialize EventStore (triggers seed on first run)
3. Initialize Router
4. Render current route
```

## Service Worker Contract (sw.js)

### Caching Strategy

| Resource | Strategy | Notes |
|----------|----------|-------|
| HTML, CSS, JS modules | CacheFirst (precached) | All static assets precached on install |
| Google Fonts CSS | CacheFirst | Cached on first load |
| Font files (woff2) | CacheFirst | Cached on first load |
| data/eventos.csv | CacheFirst (precached) | Needed for seed on first offline use |

### Events

- `install`: Precache all assets listed in manifest
- `activate`: Clean old caches
- `fetch`: Serve from cache, fallback to network (for development only)
