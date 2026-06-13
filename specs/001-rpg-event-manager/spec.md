# Feature Specification: Navegador de Eventos RPG

**Feature Branch**: `feat/001-rpg-event-manager`

**Created**: 2026-06-13

**Status**: Draft

**Input**: User description: "Desenvolva uma aplicação para a gestão de eventos que possívelmente poderão ocorrer em uma aventura de RPG. Será possível criar, visualizar, editar, ativar, inativar e excluir os eventos."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visualizar Lista de Eventos com Filtros (Priority: P1)

Como mestre de RPG, quero visualizar todos os eventos disponíveis em uma lista organizada para que eu possa rapidamente encontrar o evento adequado para a situação da aventura. A lista exibe Grau, Tipo, Nome do evento, Categoria e os primeiros 50 caracteres da Descrição. Posso filtrar por faixa de Grau (ex: 3 a 7), por Tipo (Sorte ou Revés), por múltiplas Categorias simultaneamente, ou por texto livre contido no nome ou na descrição.

**Why this priority**: A visualização e busca é o uso principal da aplicação — o mestre precisa encontrar eventos rapidamente durante uma sessão de jogo.

**Independent Test**: Pode ser testado abrindo a aplicação com dados seed e verificando que a lista aparece corretamente e que cada filtro reduz os resultados conforme esperado.

**Acceptance Scenarios**:

1. **Given** a aplicação possui eventos cadastrados, **When** o usuário abre a tela de eventos, **Then** a lista exibe todos os eventos ativos com Grau, Tipo, Nome, Categoria e 50 primeiros caracteres da Descrição.
2. **Given** a lista de eventos está visível, **When** o usuário define um range de Grau (ex: 4 a 8), **Then** apenas eventos cujo Grau esteja dentro do intervalo são exibidos.
3. **Given** a lista de eventos está visível, **When** o usuário seleciona o Tipo "Sorte", **Then** apenas eventos do tipo Sorte são exibidos.
4. **Given** a lista de eventos está visível, **When** o usuário seleciona as categorias "Criaturas & Monstros" e "Clima & Mar", **Then** apenas eventos dessas categorias são exibidos.
5. **Given** a lista de eventos está visível, **When** o usuário digita "tempestade" no campo de busca textual, **Then** apenas eventos que contenham "tempestade" no nome ou na descrição são exibidos.
6. **Given** filtros estão aplicados, **When** o usuário combina filtro de Grau, Tipo e texto livre, **Then** todos os filtros são aplicados simultaneamente (AND lógico).

---

### User Story 2 - Criar Novo Evento (Priority: P2)

Como mestre de RPG, quero criar novos eventos personalizados para que eu possa expandir o banco de eventos com situações próprias das minhas aventuras.

**Why this priority**: A criação de eventos permite personalização, que é o segundo uso mais importante após a consulta.

**Independent Test**: Pode ser testado criando um novo evento, preenchendo todos os campos obrigatórios, salvando e verificando que ele aparece na lista.

**Acceptance Scenarios**:

1. **Given** o usuário está na tela de criação de evento, **When** preenche todos os campos (Grau, Tipo, Nome, Categoria, Descrição) e salva, **Then** o evento é persistido e aparece na lista.
2. **Given** o usuário está na tela de criação, **When** tenta salvar sem preencher um campo obrigatório, **Then** uma mensagem de validação é exibida indicando o campo faltante.
3. **Given** o usuário está na tela de criação, **When** informa um Grau fora do intervalo 1–12, **Then** a aplicação rejeita o valor com mensagem de erro clara.
4. **Given** o usuário está na tela de criação, **When** informa um Tipo diferente de "Sorte" ou "Revés", **Then** a aplicação rejeita o valor.

---

### User Story 3 - Editar Evento Existente (Priority: P3)

Como mestre de RPG, quero editar eventos existentes para ajustar descrições, corrigir erros ou adaptar eventos a meu estilo de jogo.

**Why this priority**: Edição é a segunda operação de escrita mais frequente, permitindo manter os dados sempre atualizados.

**Independent Test**: Pode ser testado selecionando um evento, alterando um campo, salvando e verificando que a alteração persiste após recarregar a aplicação.

**Acceptance Scenarios**:

1. **Given** um evento existe na lista, **When** o usuário seleciona "editar", **Then** um formulário é exibido com os dados atuais do evento.
2. **Given** o formulário de edição está aberto, **When** o usuário altera a Descrição e salva, **Then** a nova descrição é persistida e visível na lista.
3. **Given** o formulário de edição está aberto, **When** o usuário tenta salvar com campo obrigatório vazio, **Then** validação impede o salvamento.

---

### User Story 4 - Ativar e Inativar Eventos (Priority: P4)

Como mestre de RPG, quero ativar ou inativar eventos para controlar quais eventos estão disponíveis para uso sem precisar excluí-los permanentemente.

**Why this priority**: Permite ao mestre "esconder" eventos sem perda de dados, criando uma curadoria da lista ativa.

**Independent Test**: Pode ser testado inativando um evento e verificando que ele não aparece na lista padrão (ou aparece com indicação visual de inativo, conforme filtro).

**Acceptance Scenarios**:

1. **Given** um evento está ativo, **When** o usuário executa a ação de inativar, **Then** o evento é marcado como inativo e não aparece na listagem padrão.
2. **Given** um evento está inativo, **When** o usuário executa a ação de ativar, **Then** o evento volta a aparecer na listagem padrão.
3. **Given** existem eventos inativos, **When** o usuário aplica um filtro para mostrar inativos, **Then** os eventos inativos são exibidos com indicação visual distinta.

---

### User Story 5 - Excluir Evento (Priority: P5)

Como mestre de RPG, quero excluir permanentemente eventos que não serão mais necessários para manter meu banco organizado.

**Why this priority**: Exclusão é uma operação destrutiva rara, mas necessária para manutenção.

**Independent Test**: Pode ser testado excluindo um evento e verificando que ele desaparece permanentemente, não sendo recuperável.

**Acceptance Scenarios**:

1. **Given** um evento existe, **When** o usuário solicita exclusão, **Then** uma confirmação é exibida antes da remoção.
2. **Given** a confirmação é aceita, **When** a exclusão é executada, **Then** o evento é removido permanentemente do banco.
3. **Given** a confirmação é negada, **When** o usuário cancela, **Then** o evento permanece inalterado.

---

### User Story 6 - Seed Inicial de Dados (Priority: P1)

Como mestre de RPG, quero que a aplicação já venha com os 133 eventos pré-cadastrados do arquivo CSV para que eu tenha conteúdo disponível desde o primeiro uso.

**Why this priority**: Sem dados iniciais a aplicação é inútil no primeiro acesso; o seed é fundamental para a experiência inicial.

**Independent Test**: Pode ser testado abrindo a aplicação pela primeira vez e verificando que os 133 eventos do CSV estão disponíveis na lista.

**Acceptance Scenarios**:

1. **Given** é o primeiro acesso à aplicação (banco vazio), **When** a aplicação é carregada, **Then** os 133 eventos do CSV são automaticamente inseridos no banco local.
2. **Given** os eventos seed já foram carregados anteriormente, **When** a aplicação é recarregada, **Then** os dados não são duplicados.

---

### User Story 7 - Uso Offline e Instalação como PWA (Priority: P2)

Como mestre de RPG, quero usar a aplicação offline e instalá-la no meu dispositivo para que eu possa consultá-la durante sessões presenciais sem depender de internet.

**Why this priority**: Sessões de RPG frequentemente ocorrem em locais sem internet estável; a capacidade offline é essencial para o uso real.

**Independent Test**: Pode ser testado instalando a PWA, desconectando a internet e verificando que todas as funcionalidades continuam operando.

**Acceptance Scenarios**:

1. **Given** o usuário acessa a aplicação em um navegador compatível, **When** o prompt de instalação aparece ou o usuário opta por instalar, **Then** a aplicação é instalada como PWA no dispositivo.
2. **Given** a aplicação está instalada, **When** o dispositivo fica sem conexão à internet, **Then** todas as funcionalidades (CRUD, filtros, listagem) continuam operando normalmente.
3. **Given** a aplicação opera offline, **When** os dados são alterados, **Then** as alterações são persistidas localmente e estão disponíveis ao reabrir a aplicação.

---

### User Story 8 - Persistência Entre Sessões e Navegadores (Priority: P1)

Como mestre de RPG, quero que meus dados sejam mantidos independente do navegador utilizado ou do modo de navegação para que eu nunca perca meus eventos personalizados.

**Why this priority**: Se os dados se perdem ao trocar de navegador ou usar modo incógnito, a confiança na aplicação é comprometida.

**Independent Test**: Pode ser testado salvando dados em um navegador, abrindo em outro e verificando que os dados persistem.

**Acceptance Scenarios**:

1. **Given** eventos foram criados/editados, **When** o usuário fecha e reabre a aplicação, **Then** todos os dados estão preservados.
2. **Given** dados estão salvos, **When** o usuário acessa a aplicação em modo incógnito ou outro navegador no mesmo dispositivo, **Then** os dados estão disponíveis.

---

### Edge Cases

- O que acontece quando o usuário tenta criar um evento com Grau 0 ou 13? → Validação impede e exibe erro.
- O que acontece quando o banco de dados local atinge limite de armazenamento? → Mensagem informativa ao usuário.
- O que acontece quando a busca textual contém caracteres especiais? → A busca trata caracteres especiais sem erro.
- O que acontece quando todos os eventos são inativados? → A lista mostra estado vazio com mensagem orientativa.
- O que acontece quando o seed CSV contém caracteres com acentos ou vírgulas na descrição? → O parser CSV trata corretamente campos entre aspas e caracteres UTF-8.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema DEVE permitir criar eventos com os campos: Grau (1–12), Tipo ("Sorte" ou "Revés"), Nome do evento, Categoria (seleção das existentes com opção de digitar nova — creatable select) e Descrição.
- **FR-002**: O sistema DEVE permitir visualizar a lista de eventos exibindo Grau, Tipo, Nome, Categoria e os 50 primeiros caracteres da Descrição.
- **FR-003**: O sistema DEVE permitir filtrar eventos por faixa de Grau (range de valor mínimo a máximo).
- **FR-004**: O sistema DEVE permitir filtrar eventos por Tipo (Sorte ou Revés).
- **FR-005**: O sistema DEVE permitir filtrar eventos por múltiplas Categorias simultaneamente.
- **FR-006**: O sistema DEVE permitir filtrar eventos por texto livre contido no nome ou na descrição.
- **FR-007**: O sistema DEVE permitir combinar múltiplos filtros simultaneamente (lógica AND).
- **FR-008**: O sistema DEVE permitir editar qualquer campo de um evento existente.
- **FR-009**: O sistema DEVE permitir ativar e inativar eventos sem excluí-los.
- **FR-010**: O sistema DEVE permitir excluir permanentemente um evento, com confirmação prévia.
- **FR-011**: O sistema DEVE carregar automaticamente os 133 eventos do arquivo CSV seed no primeiro uso, removendo sufixos-artefato de referência (padrão regex de nomes de arquivo .md com sufixo opcional +N) do campo Descrição durante o parsing.
- **FR-012**: O sistema DEVE persistir todos os dados localmente via IndexedDB, sobrevivendo a fechamento de abas e reinicializações do navegador.
- **FR-013**: O sistema DEVE funcionar integralmente offline após o primeiro carregamento.
- **FR-014**: O sistema DEVE ser instalável como PWA no dispositivo do usuário.
- **FR-015**: O sistema DEVE validar campos obrigatórios e regras de domínio (Grau 1–12, Tipo válido) antes de salvar.
- **FR-016**: O sistema NÃO DEVE requerer autenticação ou backend.
- **FR-017**: O sistema DEVE operar exclusivamente com arquivos estáticos (HTML, CSS, JS).
- **FR-018**: O sistema DEVE gerar automaticamente o Id (PK) de novos eventos.
- **FR-019**: O sistema DEVE permitir exportar todos os dados em formato JSON e importar um arquivo JSON para restaurar ou transferir dados entre navegadores.

### Key Entities

- **Evento**: Entidade principal. Atributos: Id (identificador único, chave primária), Grau (inteiro 1–12), Tipo (enumeração: "Sorte", "Revés"), Nome (texto, obrigatório), Categoria (texto, obrigatório), Descrição (texto longo, obrigatório), Ativo (booleano, padrão verdadeiro).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: O usuário consegue localizar um evento específico aplicando filtros em menos de 10 segundos.
- **SC-002**: A aplicação carrega completamente e exibe a lista de eventos em menos de 3 segundos no primeiro acesso.
- **SC-003**: 100% das funcionalidades (CRUD, filtros, listagem) operam sem conexão à internet após a primeira carga.
- **SC-004**: Os dados persistem entre sessões no mesmo navegador sem perda; transferência entre navegadores distintos é possível via exportação/importação JSON.
- **SC-005**: A aplicação é instalável como PWA e passa em auditorias de PWA (manifest válido, service worker ativo, ícones configurados).
- **SC-006**: O seed inicial popula corretamente todos os 133 eventos do CSV no primeiro uso sem duplicação em recargas subsequentes.
- **SC-007**: A interface possui aparência moderna, coesa e distinta de templates genéricos, com identidade visual própria.

## Clarifications

### Session 2026-06-13

- Q: Os sufixos-artefato no campo Descrição do CSV (ex: "Faca-uma-busca-a-respeito-do-conceito-de-duality-d-1.md+3") devem ser mantidos ou removidos? → A: Remover automaticamente durante o parsing do seed.
- Q: A Categoria no formulário deve ser texto livre, seleção fechada ou seleção com opção de nova? → A: Seleção das existentes com opção de digitar nova (creatable select).
- Q: Como garantir persistência entre navegadores diferentes no mesmo dispositivo? → A: IndexedDB para persistência principal + funcionalidade de exportar/importar dados (JSON) para transferência manual entre browsers.

## Assumptions

- O armazenamento local será feito via IndexedDB, que é a única tecnologia de banco de dados client-side que persiste dados entre sessões, é não-volátil e funciona em modo incógnito (com limitações de quota) e em qualquer navegador moderno.
- Para garantir persistência entre navegadores diferentes no mesmo dispositivo, a aplicação incluirá mecanismo de exportação/importação de dados (JSON), já que nenhuma tecnologia puramente client-side compartilha dados entre diferentes navegadores nativamente.
- A aplicação será Single Page Application (SPA) utilizando apenas arquivos estáticos (HTML, CSS, JS).
- O campo "Ativo" será adicionado ao modelo de dados como booleano (não presente no CSV original) — todos os eventos seed iniciam como ativos.
- As categorias existentes no CSV serão as opções disponíveis no filtro, podendo ser expandidas conforme novos eventos são criados.
- A aplicação não terá controle de acesso nem distinção de usuários.
- O design moderno será implementado com sistema de cores temático (inspirado em elementos náuticos/RPG), tipografia não genérica e componentes com personalidade visual.
