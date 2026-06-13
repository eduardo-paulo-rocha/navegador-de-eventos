<!--
  Sync Impact Report
  ==================================================
  Version change: 0.0.0 → 1.0.0 (initial ratification)
  Modified principles: N/A (first version)
  Added sections:
    - Core Principles (4 principles)
    - Diretrizes de Desenvolvimento
    - Fluxo de Trabalho
    - Governance
  Removed sections: N/A
  Templates requiring updates:
    - .specify/templates/plan-template.md ✅ compatible
    - .specify/templates/spec-template.md ✅ compatible
    - .specify/templates/tasks-template.md ✅ compatible
  Follow-up TODOs: none
  ==================================================
-->

# Navegador de Eventos — Constitution

## Core Principles

### I. Simplicidade Radical

- Todo código DEVE resolver um problema concreto e imediato; código
  especulativo ou "para o futuro" é proibido (YAGNI).
- Preferir soluções diretas com menos camadas de abstração. Se uma
  funcionalidade pode ser implementada sem criar classe, serviço ou
  helper extra, DEVE ser feita assim.
- Cada arquivo DEVE ter uma responsabilidade clara. Se o propósito
  não pode ser descrito em uma frase, o arquivo está fazendo demais.
- Bibliotecas e dependências externas DEVEM ser adicionadas somente
  quando a alternativa manual for significativamente mais complexa.

### II. Manutenibilidade Primeiro

- Código DEVE ser legível antes de ser "inteligente". Priorizar
  nomes descritivos, estruturas simples e fluxo linear.
- Funções e métodos DEVEM ser curtos e focados em uma única tarefa.
  Se precisar de comentário explicativo longo, o código precisa ser
  reescrito.
- A estrutura de pastas e módulos DEVE refletir o domínio do
  projeto de forma intuitiva; um desenvolvedor novo DEVE conseguir
  navegar o projeto sem documentação adicional.
- Refatorações DEVEM ser feitas de forma incremental, junto com a
  entrega de valor, nunca como tarefa isolada sem benefício visível.

### III. Experiência do Usuário Fluída

- Toda interação do usuário DEVE ser responsiva e fornecer feedback
  visual imediato (estados de loading, confirmações, transições).
- Fluxos do usuário DEVEM ter o menor número de passos possível
  para atingir o objetivo. Eliminar cliques, telas e formulários
  desnecessários.
- Mensagens de erro DEVEM ser claras, em linguagem humana, e sempre
  que possível indicar a ação corretiva.
- A interface DEVE funcionar de forma consistente em diferentes
  tamanhos de tela e dispositivos suportados.

### IV. Entrega Incremental

- Funcionalidades DEVEM ser entregues em fatias verticais completas
  que agregam valor ao usuário, nunca como camadas técnicas
  isoladas (ex: "só o backend" sem UI).
- Cada incremento DEVE resultar em software funcional que pode ser
  demonstrado e validado por um usuário real.
- Priorizar a entrega do caminho feliz (happy path) primeiro;
  tratamento de casos de borda vem em incrementos subsequentes.
- Complexidade DEVE ser introduzida apenas quando justificada por
  uma necessidade concreta e documentada.

## Diretrizes de Desenvolvimento

- **Sem automação de testes** nesta fase: a validação é feita via
  testes manuais e revisão visual. Testes automatizados poderão ser
  introduzidos em versões futuras quando o projeto amadurecer.
- **Segurança**: não há requisitos de segurança avançados neste
  momento. Aplicar apenas práticas básicas de higiene (sanitização
  de inputs, HTTPS em produção).
- **Dependências**: manter o número de dependências externas no
  mínimo necessário. Cada nova dependência DEVE ser justificada.
- **Convenções de código**: seguir as convenções idiomáticas da
  linguagem/framework escolhidos. Consistência é mais importante
  que estilo pessoal.

## Fluxo de Trabalho

- Novas funcionalidades seguem o fluxo: especificação → planejamento
  → implementação incremental → validação manual.
- Commits DEVEM ser pequenos, focados e com mensagens descritivas
  que expliquem o "porquê" da mudança.
- Antes de iniciar uma funcionalidade, verificar se ela está
  alinhada com os princípios desta constituição.
- Documentação de decisões técnicas relevantes DEVE ser feita
  inline no código ou nos artefatos do Spec Kit.

## Governance

- Esta constituição é o guia primário para decisões de design e
  implementação do projeto.
- Emendas podem ser feitas a qualquer momento, documentando a
  mudança e atualizando a versão.
- Não há processo formal de aprovação; o bom senso e o alinhamento
  com os princípios acima são suficientes.

**Version**: 1.0.0 | **Ratified**: 2026-06-12 | **Last Amended**: 2026-06-12
