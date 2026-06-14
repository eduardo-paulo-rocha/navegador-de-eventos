# ⚓ Navegador de Eventos RPG

Aplicação web para gestão de eventos que podem ocorrer em aventuras de RPG naval. Permite criar, visualizar, editar, ativar/inativar e excluir eventos, com filtros combinados para localização rápida durante sessões de jogo.

Funciona **100% offline** após o primeiro carregamento — ideal para sessões presenciais sem internet.

## Funcionalidades

- **Listagem com filtros combinados** — filtre por faixa de Grau (1–12), Tipo (Sorte/Revés), múltiplas Categorias e busca textual no nome ou descrição
- **CRUD completo** — crie, edite e exclua eventos personalizados
- **Ativação/Inativação** — controle quais eventos estão disponíveis sem excluí-los
- **133 eventos pré-cadastrados** — banco de dados seed carregado automaticamente no primeiro uso
- **Exportar/Importar JSON** — transfira seus dados entre navegadores ou dispositivos
- **PWA instalável** — instale no celular ou desktop como um aplicativo nativo
- **Tema claro/escuro** — visual náutico com acentos dourados, alternável pelo usuário

## Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Frontend | HTML5, CSS3, JavaScript ES2022+ (vanilla, ES modules) |
| Armazenamento | IndexedDB via [Dexie.js](https://dexie.org/) 4.x |
| Offline | Service Worker com precache de assets estáticos |
| PWA | Web App Manifest, ícones SVG |

Sem framework, sem build system, sem backend — apenas arquivos estáticos.

## Como executar

### Pré-requisitos

- Um navegador moderno (Chrome 90+, Firefox 90+, Safari 15+, Edge 90+)
- Um servidor HTTP local (necessário para ES modules e Service Worker)

### Opção 1 — npx serve

```bash
npx serve .
```

Acesse `http://localhost:3000` no navegador.

### Opção 2 — Python

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000` no navegador.

### Opção 3 — VS Code Live Server

Instale a extensão [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) e clique em **Go Live** na barra inferior do VS Code.

> **Nota:** Abrir `index.html` diretamente no navegador (protocolo `file://`) **não funciona** — ES modules e Service Worker exigem um servidor HTTP.

## Estrutura do projeto

```
navegador-de-eventos/
├── index.html              # Ponto de entrada (app shell)
├── manifest.json           # Manifesto PWA
├── sw.js                   # Service Worker (precache)
├── css/
│   ├── variables.css       # Design tokens e fontes
│   ├── reset.css           # Reset CSS
│   ├── layout.css          # Layout do app shell
│   └── components.css      # Estilos de componentes
├── js/
│   ├── app.js              # Entrada: SW, init DB, router
│   ├── data/
│   │   ├── db.js           # Instância Dexie + schema
│   │   ├── event-store.js  # CRUD + consultas
│   │   ├── event-validator.js  # Validação de domínio
│   │   ├── csv-parser.js   # Parser CSV (RFC 4180)
│   │   └── seed.js         # Seed de primeiro uso
│   ├── ui/
│   │   ├── router.js       # Roteador SPA (hash-based)
│   │   ├── views/          # Telas (lista, detalhe, form, config)
│   │   └── components/     # Componentes reutilizáveis
│   └── lib/
│       └── dexie.min.mjs   # Dexie.js (vendored)
├── data/
│   └── eventos.csv         # 133 eventos seed
└── assets/
    ├── fonts/              # Inter + Pirata One
    └── icons/              # Ícones SVG da PWA
```

## Modelo de dados

| Campo      | Tipo    | Regras                          |
|------------|---------|----------------------------------|
| Id         | number  | Auto-incremento (PK)            |
| Grau       | number  | Inteiro de 1 a 12               |
| Tipo       | string  | `"Sorte"` ou `"Revés"`          |
| Nome       | string  | Obrigatório                     |
| Categoria  | string  | Obrigatório                     |
| Descrição  | string  | Obrigatório                     |
| Ativo      | boolean | Padrão: `true`                  |

## Licença

Este projeto não possui uma licença definida.
