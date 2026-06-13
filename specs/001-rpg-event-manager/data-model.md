# Data Model: Navegador de Eventos RPG

**Date**: 2026-06-13 | **Spec**: [spec.md](spec.md) | **Research**: [research.md](research.md)

## Entity: Evento

### Schema (Dexie.js notation)

```javascript
db.version(1).stores({
  eventos: '++id, grau, tipo, categoria, ativo, nome'
});
```

### Attributes

| Field | Type | Constraints | Indexed | Notes |
|-------|------|-------------|---------|-------|
| id | Number (auto-increment) | PK, unique, not null | Primary key | Auto-generated. Seed events preserve original CSV IDs (1–133) |
| grau | Number | 1–12, not null | Yes | Used for range filter queries |
| tipo | String | "Sorte" \| "Revés", not null | Yes | Enum-like; used for equality filter |
| nome | String | Not null, not empty | Yes | Searchable by text (contains) |
| categoria | String | Not null, not empty | Yes | Multi-select filter; creatable (new values allowed) |
| descricao | String | Not null, not empty | No | Searchable by text (contains); truncated to 50 chars in list view |
| ativo | Boolean | Default: true | Yes | Controls visibility in default listing |

### Indexes Purpose

- `grau`: Enables efficient range queries (e.g., grau >= 3 AND grau <= 8)
- `tipo`: Enables equality filter
- `categoria`: Enables equality/anyOf filter for multi-category selection
- `ativo`: Enables filtering active/inactive events quickly
- `nome`: Enables cursor-based text search optimization

### State Transitions

```
┌─────────┐   inativar    ┌──────────┐
│  Ativo  │──────────────▶│ Inativo  │
│(default)│◀──────────────│          │
└─────────┘    ativar     └──────────┘
     │                          │
     │        excluir           │        excluir
     ▼                          ▼
┌─────────────────────────────────────┐
│           EXCLUÍDO (permanente)      │
└─────────────────────────────────────┘
```

### Validation Rules

| Field | Rule | Error Message |
|-------|------|---------------|
| grau | Must be integer between 1 and 12 inclusive | "O grau deve ser um número entre 1 e 12" |
| tipo | Must be exactly "Sorte" or "Revés" | "O tipo deve ser 'Sorte' ou 'Revés'" |
| nome | Must be non-empty string (trimmed) | "O nome do evento é obrigatório" |
| categoria | Must be non-empty string (trimmed) | "A categoria é obrigatória" |
| descricao | Must be non-empty string (trimmed) | "A descrição é obrigatória" |

### Seed Data

- Source: `data/eventos.csv` (133 records)
- Transform during seed:
  1. Parse CSV respecting RFC 4180 (quoted fields with internal commas)
  2. Strip trailing artifact suffixes from `descricao` field (regex: `/\s*\S+\.md(\+\d+)?$/`)
  3. Add `ativo: true` to all records
  4. Preserve original `id` values (1–133)
- Idempotency: Check if `eventos` table has records before seeding; skip if count > 0

### Export/Import Schema (JSON)

```json
{
  "version": 1,
  "exportedAt": "2026-06-13T12:00:00.000Z",
  "eventos": [
    {
      "id": 1,
      "grau": 1,
      "tipo": "Sorte",
      "nome": "Ilha Fantástica",
      "categoria": "Exploração & Descobertas",
      "descricao": "Uma ilha lendária emerge do mar...",
      "ativo": true
    }
  ]
}
```

Import strategy: `bulkPut` (upsert by id) — existing records with same id are overwritten, new ids are added.

## Derived Data (Not Stored)

| Data | Source | Computation |
|------|--------|-------------|
| categorias disponíveis | eventos table | `SELECT DISTINCT categoria FROM eventos` (Dexie: `.orderBy('categoria').uniqueKeys()`) |
| descrição truncada | descricao field | `descricao.substring(0, 50)` — computed at render time |
| contagem filtrada | filter result | Count of currently displayed records — computed in-memory |

## Categories (Seed Values)

From the CSV, the following categories exist:

1. Exploração & Descobertas
2. Recursos & Economia
3. Sobrenatural & Místico
4. Social & Político
5. Criaturas & Monstros
6. Clima & Mar
7. Tripulação & Moral

New categories can be created by users when adding/editing events (creatable select).
