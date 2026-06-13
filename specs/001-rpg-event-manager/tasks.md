# Tasks: Navegador de Eventos RPG

**Input**: Design documents from `/specs/001-rpg-event-manager/`

**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/modules.md, quickstart.md

**Tests**: Not included — per constitution, validation is manual in this phase.

**Organization**: Tasks grouped by user story for independent implementation and testing.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Exact file paths included in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, dependencies, app shell and design system

- [ ] T001 Create project directory structure per plan.md (css/, js/data/, js/ui/views/, js/ui/components/, js/lib/, assets/icons/, assets/fonts/)
- [ ] T002 Download and vendor Dexie.js 4.x as ES module in js/lib/dexie.min.mjs
- [ ] T003 [P] Create CSS design tokens (dark nautical/RPG theme with gold accents) in css/variables.css
- [ ] T004 [P] Create minimal CSS reset in css/reset.css
- [ ] T005 [P] Create app shell layout (header, main content area, navigation) in css/layout.css
- [ ] T006 Create index.html with app shell markup, CSS imports, and ES module script entry point in index.html
- [ ] T007 [P] Download and self-host font files (Inter + Pirata One) in assets/fonts/ with @font-face declarations in css/variables.css
- [ ] T008 [P] Create PWA icons (192x192 and 512x512) in assets/icons/

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core data layer and routing that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T009 Implement Dexie database instance and schema definition (eventos table with indexes: ++id, grau, tipo, categoria, ativo, nome) in js/data/db.js
- [ ] T010 Implement event validator with all validation rules from data-model.md in js/data/event-validator.js
- [ ] T011 [P] Implement RFC 4180 CSV parser (~30 LOC, handles quoted fields and UTF-8) in js/data/csv-parser.js
- [ ] T012 Implement seed logic (fetch CSV, parse, strip .md artifact suffixes from descricao via regex, add ativo:true, bulkAdd with idempotency check) in js/data/seed.js
- [ ] T013 Implement EventStore data access layer (init, queryEvents, getById, create, update, setAtivo, remove, getCategories) per contracts/modules.md in js/data/event-store.js
- [ ] T014 Implement hash-based SPA router with route definitions (#/, #/eventos, #/eventos/novo, #/eventos/:id, #/eventos/:id/editar, #/configuracoes) in js/ui/router.js
- [ ] T015 [P] Implement toast notification component (success, error, info states with auto-dismiss) in js/ui/components/toast.js
- [ ] T016 [P] Implement confirmation modal component (title, message, confirm/cancel actions) in js/ui/components/modal.js
- [ ] T017 [P] Create component styles (cards, forms, buttons, modals, toasts, filters) in css/components.css
- [ ] T018 Implement app entry point (service worker registration, EventStore init with seed, router initialization) in js/app.js

**Checkpoint**: Database initialized with seed data, router functional, all shared components ready

---

## Phase 3: User Story 1 — Visualizar Lista de Eventos com Filtros (Priority: P1) 🎯 MVP

**Goal**: Display all active events in a filterable list showing Grau, Tipo, Nome, Categoria, and first 50 chars of Descrição

**Independent Test**: Open the app → see 133 seed events listed → apply each filter type and verify results reduce correctly

### Implementation for User Story 1

- [ ] T019 [US1] Implement event-card component (renders single event row with Grau, Tipo, Nome, Categoria, truncated Descrição, action buttons) in js/ui/components/event-card.js
- [ ] T020 [US1] Implement filter-panel component (Grau range slider/inputs min-max, Tipo radio buttons, Categoria multi-select checkboxes, text search input, active/inactive toggle) in js/ui/components/filter-panel.js
- [ ] T021 [US1] Implement event-list view (renders filter-panel + scrollable list of event-cards, calls EventStore.queryEvents with combined filters, shows result count and empty state message) in js/ui/views/event-list.js
- [ ] T022 [US1] Wire event-list view as default route (#/ and #/eventos) in js/ui/router.js

**Checkpoint**: App opens showing 133 events with working filters (Grau range, Tipo, Categoria multi-select, text search, combined AND logic)

---

## Phase 4: User Story 6 — Seed Inicial de Dados (Priority: P1) 🎯 MVP

**Goal**: Auto-populate 133 events from CSV on first launch without duplicating on reload

**Independent Test**: Clear browser data → open app → verify 133 events appear → reload → verify still 133 (no duplicates)

### Implementation for User Story 6

- [ ] T023 [US6] Verify seed integration end-to-end: confirm csv-parser handles all 133 rows correctly (quoted fields with commas, UTF-8 accents), artifact suffixes stripped, ativo:true set, idempotency works on reload — adjust js/data/seed.js and js/data/csv-parser.js as needed

**Checkpoint**: First launch shows 133 clean events; reloads do not duplicate data

---

## Phase 5: User Story 8 — Persistência Entre Sessões (Priority: P1) 🎯 MVP

**Goal**: Data survives tab close, browser restart; export/import enables cross-browser transfer

**Independent Test**: Create an event → close tab → reopen → event is still there. Export JSON → import in another browser → data appears.

### Implementation for User Story 8

- [ ] T024 [US8] Implement exportData function (JSON.stringify all eventos with version and timestamp metadata) in js/data/event-store.js
- [ ] T025 [US8] Implement importData function (parse JSON, validate schema version, bulkPut upsert by id, return added/updated counts) in js/data/event-store.js
- [ ] T026 [US8] Implement settings view with export button (Blob download as .json file) and import section (file input + upload + result toast) in js/ui/views/settings.js
- [ ] T027 [US8] Wire settings view to #/configuracoes route and add navigation link in js/ui/router.js

**Checkpoint**: Data persists across sessions; export produces valid JSON; import restores data in another browser

---

## Phase 6: User Story 2 — Criar Novo Evento (Priority: P2)

**Goal**: Create new events with validated fields (Grau 1–12, Tipo Sorte/Revés, Nome, Categoria as creatable select, Descrição)

**Independent Test**: Navigate to create form → fill all fields → save → new event appears in list. Try invalid values → see validation errors.

### Implementation for User Story 2

- [ ] T028 [US2] Implement event-form view in create mode (form with Grau number input 1–12, Tipo select, Nome text input, Categoria creatable select populated from EventStore.getCategories, Descrição textarea, save/cancel buttons, validation error display) in js/ui/views/event-form.js
- [ ] T029 [US2] Wire create form to #/eventos/novo route and add "Novo Evento" button to event-list view header in js/ui/router.js and js/ui/views/event-list.js

**Checkpoint**: Users can create new events with full validation; new events appear immediately in list

---

## Phase 7: User Story 3 — Editar Evento Existente (Priority: P3)

**Goal**: Edit any field of an existing event with pre-populated form and validation

**Independent Test**: Click edit on an event → form shows current values → change Descrição → save → list shows updated description

### Implementation for User Story 3

- [ ] T030 [US3] Extend event-form view to support edit mode (load event by id via EventStore.getById, pre-populate all fields, call EventStore.update on save) in js/ui/views/event-form.js
- [ ] T031 [US3] Implement event-detail view (full read-only display of all fields with edit and back buttons) in js/ui/views/event-detail.js
- [ ] T032 [US3] Wire detail view to #/eventos/:id and edit form to #/eventos/:id/editar routes, add row click → detail navigation in event-card in js/ui/router.js and js/ui/components/event-card.js

**Checkpoint**: Users can view full event details and edit any field with persistence

---

## Phase 8: User Story 4 — Ativar e Inativar Eventos (Priority: P4)

**Goal**: Toggle event active/inactive status; inactive events hidden from default list, visible via filter toggle

**Independent Test**: Inactivate an event → it disappears from list → toggle "show inactive" filter → it reappears with visual distinction → reactivate → it's back in default list

### Implementation for User Story 4

- [ ] T033 [US4] Add ativar/inativar toggle button to event-card and event-detail views (calls EventStore.setAtivo, refreshes list) in js/ui/components/event-card.js and js/ui/views/event-detail.js
- [ ] T034 [US4] Add active/inactive visual distinction (opacity, badge, strikethrough) to event-card for inactive events in css/components.css and js/ui/components/event-card.js
- [ ] T035 [US4] Verify filter-panel "show inactive" toggle integrates with EventStore.queryEvents ativo filter in js/ui/components/filter-panel.js

**Checkpoint**: Events can be toggled active/inactive; inactive events are hidden by default but visible via filter

---

## Phase 9: User Story 5 — Excluir Evento (Priority: P5)

**Goal**: Permanently delete events with confirmation dialog

**Independent Test**: Click delete on event → confirmation modal appears → confirm → event gone permanently → cancel on another → event stays

### Implementation for User Story 5

- [ ] T036 [US5] Add delete button to event-card and event-detail views (shows confirmation modal, calls EventStore.remove on confirm, shows success toast, refreshes list) in js/ui/components/event-card.js and js/ui/views/event-detail.js

**Checkpoint**: Events can be permanently deleted with confirmation; no recovery possible

---

## Phase 10: User Story 7 — PWA Offline e Instalação (Priority: P2)

**Goal**: App installable as PWA, all features work offline after first load

**Independent Test**: Open app → install PWA → disconnect internet → verify all CRUD + filters work → reconnect → no issues

### Implementation for User Story 7

- [ ] T037 [US7] Create PWA manifest with app name, theme color, icons, start_url, display:standalone in manifest.json
- [ ] T038 [US7] Implement service worker with Workbox precache strategy (cache all HTML, CSS, JS, fonts, CSV, icons) in sw.js
- [ ] T039 [US7] Create workbox-config.js with glob patterns for all static assets and generate precache manifest
- [ ] T040 [US7] Add manifest link and meta tags (theme-color, apple-touch-icon, viewport) to index.html

**Checkpoint**: App installs as PWA, works fully offline, all cached assets load from service worker

---

## Phase 11: Polish & Cross-Cutting Concerns

**Purpose**: Responsive design, empty states, final UX refinements

- [ ] T041 [P] Add responsive design breakpoints (mobile-first: card layout on mobile, table-like on desktop) in css/layout.css and css/components.css
- [ ] T042 [P] Add empty state messages ("Nenhum evento encontrado" with filter reset suggestion) to event-list view in js/ui/views/event-list.js
- [ ] T043 [P] Add loading state indicator during database initialization in js/app.js
- [ ] T044 Add navigation highlighting (active route visual indicator) in js/ui/router.js and css/layout.css
- [ ] T045 Run quickstart.md validation: verify app loads, seed works, all routes navigate, filters function, CRUD complete, export/import works, PWA installs, offline mode functional

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies — start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1 — BLOCKS all user stories
- **Phases 3–5 (US1, US6, US8 — all P1)**: Depend on Phase 2. US1 (list) must come first as other views navigate back to it
- **Phase 6 (US2 — Create)**: Depends on Phase 3 (needs list view for navigation)
- **Phase 7 (US3 — Edit)**: Depends on Phase 6 (extends event-form.js created in US2)
- **Phase 8 (US4 — Activate)**: Depends on Phase 3 (needs event-card + filter-panel)
- **Phase 9 (US5 — Delete)**: Depends on Phase 3 (needs event-card + modal)
- **Phase 10 (US7 — PWA)**: Can start after Phase 1 but best done after all features are complete to ensure precache covers all files
- **Phase 11 (Polish)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (List + Filters)**: Foundation only — independent, MVP entry point
- **US6 (Seed)**: Foundation only — verifies what T012 already implemented
- **US8 (Persistence + Export)**: Foundation only — adds export/import to settings view
- **US2 (Create)**: Depends on US1 (list view exists for redirect after save)
- **US3 (Edit)**: Depends on US2 (reuses event-form.js)
- **US4 (Activate)**: Depends on US1 (needs event-card, filter-panel)
- **US5 (Delete)**: Depends on US1 (needs event-card, modal)
- **US7 (PWA)**: Best done last (precache manifest needs all files finalized)

### Within Each Phase

- Tasks marked [P] can run in parallel
- Sequential tasks depend on prior task in same phase
- Each phase checkpoint must pass before next phase begins

### Parallel Opportunities

**Phase 1 parallel group:**
```
T003 (variables.css) | T004 (reset.css) | T007 (fonts) | T008 (icons)
```

**Phase 2 parallel group:**
```
T011 (csv-parser) | T015 (toast) | T016 (modal) | T017 (components.css)
```

---

## Implementation Strategy

### MVP First (Phases 1–5: Setup + Foundation + US1 + US6 + US8)

1. Complete Phase 1: Setup — project structure and design system
2. Complete Phase 2: Foundational — database, router, shared components
3. Complete Phase 3: US1 — event list with filters (app is usable!)
4. Complete Phase 4: US6 — verify seed integrity
5. Complete Phase 5: US8 — export/import for data safety
6. **STOP and VALIDATE**: 133 events listed, filters work, data persists, export/import functional
7. This is a demonstrable MVP

### Incremental Delivery

1. MVP (Phases 1–5) → Usable read-only app with data safety
2. Add US2 (Create) → Users can add custom events
3. Add US3 (Edit) → Full CRUD on events
4. Add US4 (Activate/Inactivate) → Event curation
5. Add US5 (Delete) → Complete lifecycle management
6. Add US7 (PWA) → Offline + installable
7. Polish → Responsive, empty states, loading indicators
8. Each increment adds value without breaking previous functionality
