# Implementation Plan: Navegador de Eventos RPG

**Branch**: `feat/001-rpg-event-manager` | **Date**: 2026-06-13 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-rpg-event-manager/spec.md`

## Summary

PWA estática para gestão de eventos de RPG naval/aventura. Permite CRUD de eventos, filtros combinados, ativação/inativação, e exportação/importação JSON. Funciona 100% offline após primeiro carregamento. Armazenamento local via IndexedDB (Dexie.js). Interface com tema náutico/RPG escuro com acentos dourados. Sem backend, sem framework, sem build system — apenas ES modules nativos.

## Technical Context

**Language/Version**: JavaScript ES2022+ (vanilla, native ES modules)

**Primary Dependencies**: Dexie.js 4.x (IndexedDB wrapper), Workbox 7.x (service worker precache)

**Storage**: IndexedDB via Dexie.js

**Testing**: Manual testing (per constitution — automated tests in future phases)

**Target Platform**: Modern browsers (Chrome 90+, Firefox 90+, Safari 15+, Edge 90+) + PWA install

**Project Type**: Static SPA / PWA (offline-first)

**Performance Goals**: <3s first load, <10s event lookup with filters, 60fps UI interactions

**Constraints**: Offline-first, no backend, static files only, <5MB total assets, no build system

**Scale/Scope**: 133 seed events + hundreds of user events, single user, ~15 source files

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Evidence |
|-----------|--------|----------|
| I. Simplicidade Radical | ✅ PASS | No framework, no build, 2 deps only (Dexie + Workbox), each file single-responsibility |
| II. Manutenibilidade Primeiro | ✅ PASS | Clear module boundaries (data/, ui/, lib/), descriptive naming, linear flow |
| III. Experiência do Usuário Fluída | ✅ PASS | Responsive design, filter feedback, toasts, modals, minimal steps per action |
| IV. Entrega Incremental | ✅ PASS | Vertical slices: seed+list → form CRUD → filters → PWA → export/import |

**Diretrizes Compliance**:
- Sem automação de testes: ✅ (manual testing only)
- Mínimas dependências: ✅ (2 production deps)
- Convenções idiomáticas: ✅ (standard ES module patterns)

**No violations. No complexity tracking needed.**

## Project Structure

### Documentation (this feature)

```text
specs/001-rpg-event-manager/
├── plan.md              # This file
├── spec.md              # Feature specification
├── research.md          # Phase 0: technical decisions
├── data-model.md        # Phase 1: entity schema
├── quickstart.md        # Phase 1: dev setup guide
├── contracts/
│   └── modules.md       # Phase 1: module interfaces
└── checklists/
    └── requirements.md  # Spec quality checklist
```

### Source Code (repository root)

```text
navegador-de-eventos/
├── index.html              # Entry point (app shell)
├── manifest.json           # PWA manifest
├── sw.js                   # Service Worker (Workbox precache)
├── css/
│   ├── variables.css       # Design tokens
│   ├── reset.css           # Minimal reset
│   ├── layout.css          # App shell grid/flex
│   └── components.css      # UI component styles
├── js/
│   ├── app.js              # Entry: SW reg, init, router
│   ├── data/
│   │   ├── db.js           # Dexie instance + schema
│   │   ├── event-store.js  # CRUD + query functions
│   │   ├── event-validator.js
│   │   ├── csv-parser.js   # RFC 4180 parser
│   │   └── seed.js         # First-run seeding
│   ├── ui/
│   │   ├── router.js       # Hash-based SPA router
│   │   ├── views/
│   │   │   ├── event-list.js
│   │   │   ├── event-detail.js
│   │   │   ├── event-form.js
│   │   │   └── settings.js
│   │   └── components/
│   │       ├── filter-panel.js
│   │       ├── event-card.js
│   │       ├── modal.js
│   │       └── toast.js
│   └── lib/
│       └── dexie.min.mjs   # Vendored Dexie.js
├── data/
│   └── eventos.csv         # Seed CSV
└── assets/
    ├── icons/              # PWA icons
    └── fonts/              # Self-hosted fonts
```

**Structure Decision**: Single flat SPA structure — no frontend/backend split needed. Modules organized by concern (data layer vs UI layer). Vendored dependency (Dexie) avoids CDN reliance for offline-first requirement.
