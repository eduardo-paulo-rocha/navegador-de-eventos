# Research: Navegador de Eventos RPG

**Date**: 2026-06-13 | **Spec**: [spec.md](spec.md)

## Research Tasks

### 1. IndexedDB Wrapper — Dexie.js vs idb vs raw IndexedDB

**Decision**: Dexie.js

**Rationale**:
- API fluente e intuitiva que abstrai a complexidade do IndexedDB nativo
- Suporte nativo a queries com índices compostos (necessário para filtros por Grau range + Tipo)
- Suporte a versionamento de schema (útil para o campo "Ativo" adicionado ao modelo)
- ~45KB gzipped — leve o suficiente para PWA
- Funciona offline sem configuração adicional (é apenas wrapper sobre IndexedDB)
- Comunidade ativa, documentação excelente

**Alternatives considered**:
- **idb**: Mais leve (~1.2KB), mas API mais verbosa e sem query builder; exigiria mais código manual para filtros complexos
- **Raw IndexedDB**: Zero dependências, mas API baseada em callbacks/eventos é complexa e propensa a bugs; violaria o princípio de Simplicidade Radical da constituição

---

### 2. PWA / Service Worker — Workbox vs manual SW

**Decision**: Workbox (via workbox-cli ou inline em build script simples)

**Rationale**:
- Abstrai strategies de cache (CacheFirst para assets estáticos, NetworkFirst não necessário pois é offline-only)
- Precache manifest gerado automaticamente — garante que todos os assets estão cached
- Menos bugs que service worker manual (race conditions, versioning)
- Pode ser configurado via arquivo de config simples sem build system complexo

**Alternatives considered**:
- **Service Worker manual**: Controle total, zero deps, mas muito propenso a bugs sutis de cache invalidation; a complexidade não se justifica para esta aplicação
- **Sem service worker** (apenas AppCache): Depreciado, não funciona em browsers modernos

---

### 3. CSS / Design System — Framework vs Custom CSS

**Decision**: CSS Custom Properties + módulos CSS manuais (sem framework)

**Rationale**:
- Requisito explícito: "aparência moderna que não seja genérica" — frameworks como Bootstrap produzem resultado genérico
- Custom Properties permitem tema coeso e consistente com custo zero de bundle
- Componentes visuais serão poucos (lista, formulário, filtros, modais) — não justifica framework
- Fonte personalizada via Google Fonts (carregada e cacheada pelo SW para offline)
- Paleta temática inspirada em pergaminho/oceano/aventura: tons escuros com acentos dourados

**Alternatives considered**:
- **Tailwind CSS**: Requer build step (PostCSS), viola "apenas arquivos estáticos" sem complexidade de build
- **Bootstrap/Bulma**: Resultado genérico, viola requisito de aparência não-genérica
- **Pico CSS**: Minimal mas limitado para customização profunda do tema

---

### 4. Build System — Bundler vs Vanilla

**Decision**: Sem bundler — módulos ES nativos + script de geração de precache Workbox

**Rationale**:
- Requisito: "apenas arquivos estáticos" sem dependência de backend ou build complexo
- ES Modules funcionam nativamente em todos os browsers modernos (import/export)
- Dexie.js disponível como ESM via CDN (unpkg/esm.sh) ou arquivo local
- Único "build step" será gerar o precache manifest do Workbox (CLI one-shot)
- Simplicidade Radical: menos ferramentas = menos pontos de falha

**Alternatives considered**:
- **Vite**: DX excelente, mas adiciona Node.js como dependência de desenvolvimento e layer de abstração desnecessária para <10 arquivos JS
- **esbuild**: Rápido mas desnecessário — não temos TypeScript nem JSX
- **Webpack**: Overkill absoluto para este escopo

---

### 5. CSV Parsing — Biblioteca vs Custom

**Decision**: Parser CSV custom inline (< 30 linhas)

**Rationale**:
- O CSV de seed é estático, controlado e com estrutura fixa (6 campos)
- Os únicos desafios são: campos entre aspas (Descrição contém vírgulas) e caracteres UTF-8
- Um parser simples que lida com RFC 4180 (quoted fields) é trivial para este caso
- Evita dependência extra (PapaParse ~20KB) para operação executada uma única vez

**Alternatives considered**:
- **PapaParse**: Robusto e completo, mas 20KB+ para uma operação que roda uma vez no seed; viola princípio de mínimas dependências

---

### 6. Remoção de Sufixos-Artefato do CSV

**Decision**: Regex aplicada durante o parsing do seed

**Rationale**:
- Padrão identificado: sufixos que terminam com nomes de arquivo `.md` opcionalmente seguidos por `+N`
- Regex: `/\s*\S+\.md(\+\d+)?$/` aplicada ao campo Descrição
- Operação one-shot durante seed — zero impacto em performance subsequente

---

### 7. Estratégia de Id (PK)

**Decision**: Auto-increment gerenciado pelo Dexie.js (IndexedDB auto-increment)

**Rationale**:
- IndexedDB suporta auto-increment nativamente via keyPath
- Dexie.js expõe isso como `++id` na definição do schema
- Os IDs do CSV (1–133) serão preservados como estão; novos eventos recebem IDs a partir do próximo disponível
- Não há necessidade de UUID (sem sincronização multi-device)

**Alternatives considered**:
- **UUID v4**: Desnecessário sem sync multi-device; IDs numéricos são mais legíveis e ocupam menos espaço
- **nanoid**: Mesma razão que UUID — complexidade injustificada

---

### 8. Exportação/Importação JSON

**Decision**: Blob download + File input upload

**Rationale**:
- `JSON.stringify` de todos os registros do Dexie → Blob → `URL.createObjectURL` → anchor download
- Importação via `<input type="file">` + `FileReader` → parse JSON → `bulkPut` no Dexie
- Merge strategy: importação sobrescreve registros com mesmo Id, adiciona novos
- Sem necessidade de File System Access API (suporte limitado)

---

## Summary of Technical Stack

| Layer | Technology | Justification |
|-------|-----------|---------------|
| Runtime | Vanilla JS (ES2022 modules) | Zero framework overhead, static files |
| Storage | IndexedDB via Dexie.js | Persistent, offline, structured queries |
| PWA/Cache | Workbox (precache) | Reliable offline, auto cache manifest |
| Styling | Custom CSS + CSS Variables | Non-generic theme, zero bundle cost |
| Fonts | Inter (body) + Pirata One (headings) | Modern + RPG personality |
| Icons | Lucide (SVG inline subset) | Lightweight, no icon font |
| Build | None (ES modules nativo) | Máxima simplicidade |
| CSV Parse | Custom inline (~30 LOC) | One-shot operation, no dependency |
