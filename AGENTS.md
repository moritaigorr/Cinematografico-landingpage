# Orientações para agentes

Este projeto usa o Personal AI OS como referência de trabalho. Quando uma tarefa se beneficiar de uma das skills `personal-ai-os`, leia suas instruções disponíveis na sessão e aplique as mais pertinentes ao pedido.

- Para interfaces, considere `definir-produto`, `definir-direcao-criativa`, `projetar-interface` e `desenvolver-frontend`, conforme o escopo.
- Para implementação e qualidade, considere `analisar-arquitetura`, `desenvolver-backend`, `testar-sistema`, `revisar-alteracoes` e `revisar-seguranca`, quando relevantes.
- Para pesquisa, planejamento e criação visual, use as skills correspondentes do plugin quando ajudarem na tarefa.

As definições de agentes do Personal AI OS são referências de papéis. A disponibilidade de agentes e a delegação dependem dos recursos e instruções da sessão. Não presuma que um agente foi executado; relate apenas o trabalho e as verificações realizados.

Antes de alterar o projeto, examine os arquivos e as instruções relevantes. Mantenha as mudanças no escopo solicitado e informe as verificações feitas e suas limitações.

Para mudanças visuais ou de interação nas landing pages, use os testes Playwright compartilhados na raiz e inspecione capturas das seções afetadas em tamanhos adequados. Ao criar uma nova landing page, acrescente testes relevantes em `tests/`. Informe quando uma verificação visual ou interativa não puder ser feita.
