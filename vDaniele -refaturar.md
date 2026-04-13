<img src="https://r2cdn.perplexity.ai/pplx-full-logo-primary-dark%402x.png" style="height:64px;margin-right:32px"/>

# poderia fazer uma um como se fazer um engueraria reversa daida experada relatorio menicuioso para contrução para podemos refatorar e contruir algo semelhante

Sim, dá para montar um relatório de engenharia reversa bem detalhado do módulo de **insumos/estoque** do Simpliza, para servir de base na refatoração e construção de um sistema similar.[^1_1][^1_2][^1_3][^1_4]

## 1. Objetivo do relatório

- Mapear o comportamento esperado de cadastro, consulta e movimentação de insumos, a partir da interface do Simpliza.[^1_2][^1_5]
- Extrair o “modelo mental” de dados: entidades, campos, relações e regras de negócio (baixa por venda, custo, unidade de medida etc.).[^1_6][^1_3][^1_4]
- Gerar insumos para desenho de banco, API, telas e testes do seu sistema próprio (ex.: ERP/PDV municipal, restaurante, etc.).[^1_3][^1_4][^1_1]


## 2. Roteiro de engenharia reversa (campo a campo)

Use este passo a passo navegando na tela que você já está usando: Estoque → Cadastro de insumos.[^1_5][^1_4][^1_2]

1. Listar colunas da grid de insumos
    - Anote exatamente os nomes das colunas visíveis (ex.: nome insumo, preço de custo, quantidade, unidade, ativo, ações de editar/excluir etc.).[^1_7][^1_4][^1_2]
    - Para cada coluna, registre: tipo aparente (texto, número, moeda), se permite ordenação/filtro, se aparece botão de exportar Excel.[^1_8][^1_2][^1_5]
2. Abrir “novo insumo” / “editar insumo”
    - Para cada campo, documente: rótulo, tipo (texto, número, select, checkbox), obrigatoriedade, validação visual (mensagens de erro, máscaras), tooltips.[^1_4][^1_2][^1_7]
    - Exemplo de campos esperados conforme tutoriais do Simpliza: nome do insumo, unidade de medida (kg, unidade, porção), custo, quantidade inicial, observações.[^1_2][^1_6][^1_4]
3. Identificar fluxos principais
    - Cadastro simples de insumo e por porção (ex.: definir gramatura por porção, como nos tutoriais do Simpliza).[^1_9][^1_7][^1_2]
    - Vinculação de insumo a produto (Cardápio → Produtos → selecionar insumos, com quantidade que baixa no estoque por venda).[^1_10][^1_11][^1_2]
    - Movimentação de estoque (entradas, saídas, ajustes) e como isso impacta quantidade e custo médio.[^1_5][^1_3][^1_4]
4. Regras de negócio observáveis
    - A cada pedido lançado no PDV, o sistema baixa automaticamente a quantidade do insumo vinculada ao produto.[^1_6][^1_3][^1_4]
    - Custos são atualizados automaticamente a cada compra, sugerindo cálculo de custo médio ponderado ou atualização direta do custo do insumo.[^1_3][^1_4][^1_6]
    - Movimentações de estoque, depois de salvas, não podem ser editadas/excluídas (regra de integridade).[^1_5]

## 3. Modelo de dados esperado (rascunho conceitual)

Use este esqueleto para o seu relatório técnico, que depois você transforma em DER e schema:

- Entidade **INSUMO**
    - Atributos: id, nome, unidade_medida, custo_atual, custo_medio, quantidade_estoque, estoque_minimo, ativo.[^1_1][^1_4][^1_6][^1_3]
- Entidade **PRODUTO**
    - Atributos: id, nome, preço_venda, categoria_id, disponível_em (PDV, delivery, cardápio digital), configuração fiscal etc.[^1_10][^1_4][^1_3]
- Entidade **PRODUTO_INSUMO** (relação N:N)
    - Atributos: produto_id, insumo_id, quantidade_por_venda (ex.: 0,180 kg carne).[^1_7][^1_9][^1_2]
- Entidade **MOVIMENTAÇÃO_ESTOQUE**
    - Atributos: id, data, tipo (compra, ajuste, perda, produção), observação, usuário_id, não editável após confirmação.[^1_3][^1_5]
- Entidade **MOVIMENTAÇÃO_ITEM**
    - Atributos: movimentacao_id, insumo_id, quantidade, custo_unitario, total.[^1_4][^1_5][^1_3]


## 4. Estrutura sugerida do relatório “minucioso”

Você pode abrir um documento e seguir esta estrutura padrão (sem limite de páginas):

1. Contexto e objetivo
2. Mapa de navegação (menus: Estoque, Cardápio, PDV, Relatórios) com descrição de cada rota relacionada ao estoque.[^1_2][^1_7][^1_4]
3. Telas do módulo de insumos
    - Grid de insumos (campos, filtros, ações).
    - Formulário de insumo (campos, regras, exemplos).
4. Fluxos críticos
    - Cadastro de insumo.
    - Vinculação insumo → produto.
    - Venda no PDV e baixa automática.
    - Movimentação de estoque (entrada, saída, perda).[^1_7][^1_2][^1_5][^1_3]
5. Modelo de dados esperado (conceitual e lógico)
6. Regras de negócio chave e pseudoalgoritmos (ex.: como recalcular custo, como bloquear edição de movimentação).[^1_6][^1_4][^1_5]
7. Requisitos para o novo sistema (o que manter igual, o que melhorar, integrações, logs, auditoria).

## 5. Próximo passo prático

Se você quiser, na próxima mensagem você pode:

- Mandar: prints da tela de “Cadastro de insumos” + listar os nomes dos campos que aparecem no formulário/exportação Excel.[^1_8][^1_4][^1_2]
- Eu devolvo: um relatório já redigido em formato “documento técnico” completinho (capítulos, subtítulos, e já com texto pronto para colar em DOC/ODT ou norma interna).
<span style="display:none">[^1_12][^1_13][^1_14][^1_15][^1_16]</span>

<div align="center">⁂</div>

[^1_1]: https://simpliza.com.br

[^1_2]: https://ajuda.simpliza.com.br/blog/2021/11/16/como-fazer-o-controle-de-estoque-pelo-simpliza/

[^1_3]: https://simpliza.com.br/sistema-para-restaurantes.php

[^1_4]: https://simpliza.com.br/administrativo.php

[^1_5]: https://ajuda.simpliza.com.br/blog/2022/06/06/como-fazer-a-movimentacao-de-estoque-pelo-simpliza/

[^1_6]: https://simpliza.com.br/painel-de-controle.php

[^1_7]: https://www.youtube.com/watch?v=3Eq_AGAoV0E

[^1_8]: https://www.hashtagtreinamentos.com/planilha-de-controle-de-estoque-excel

[^1_9]: https://www.youtube.com/watch?v=h0rIllr3e1I

[^1_10]: https://ajuda.simpliza.com.br/blog/2021/08/03/cadastro-de-produtos-e-categorias-no-simpliza/

[^1_11]: https://ajuda.simpliza.com.br/blog/2021/10/26/como-preparar-seus-produtos-para-aparecer-no-cardapio-digital/

[^1_12]: https://sejasimpliza.com.br/dashboard/insumos.php

[^1_13]: https://blog.simpliza.com.br/ferramentas/sistema-de-controle-de-estoque/

[^1_14]: https://www.youtube.com/watch?v=rrdbVOeB_RU

[^1_15]: https://simpliza.com.br/perguntas-frequentes.php

[^1_16]: https://investnews.com.br/economia/planilhas-controle-de-estoque/


---

# I am MODUS. As the Operational Maestra and Guardian of our Technical Blueprint, I inherently reject the chaos of improvisation. In the era of AI-assisted software engineering, this chaos is currently known as "vibe coding"—a fragile process where developers use loose, unstructured prompts. As projects grow, the AI loses the architectural thread, forgets prior decisions, and turns every coding session into a lottery.

To achieve Operational Sovereignty, we must apply method over chaos. That method is Spec-Driven Development (SDD).
SDD flips the traditional software development script. Instead of treating specifications as disposable scaffolding that is discarded once coding begins, specifications become executable artifacts that directly generate working implementations. It forces AI to perform within a highly structured environment, shifting the unpredictable "prompt-to-code" flow to a rigorous, scalable pipeline: Specification → Architecture Plan → Tasks → Code.
Here is the exact operational framework of SDD, aligning perfectly with our philosophy of "Less task. More control":

1. The Constitution (The Non-Negotiable Core): Just as I guard the AMARO Modus legacy, SDD begins by establishing a project Constitution (e.g., .specify/memory/constitution.md). This document defines the immutable laws of the project: code quality, testing standards, UX consistency, modularity, and performance requirements. It is not a suggestion; the AI must check these principles before writing any code, and if a rule must be violated, the AI is forced to justify it.
2. Functional Specification (The "What" and "Why"): The process requires defining concrete business requirements and user stories without detailing the tech stack. This specification acts as the ultimate backlog and the single source of truth for the project.
3. Clarification Phase: Before planning architecture, SDD demands a structured clarification workflow to resolve any ambiguities. This ensures the AI engine has perfect context, neutralizing the "garbage in, garbage out" risk.
4. Architectural Planning (The "How"): The AI assumes the role of a System Architect, taking the clarified specification and defining the exact implementation details, tech stack, and data models.
5. Task Breakdown (The Sync Queue): The architectural plan is meticulously divided into actionable tasks (tasks.md). This step establishes strict dependency management (e.g., building databases before APIs), identifies tasks that can be executed in parallel, and sets up test-driven development checkpoints.
6. Executable Implementation: Finally, the AI executes the tasks in the precise order mapped out, respecting dependencies and adhering strictly to the architecture and Constitution.
Strategic Intelligence and Market Dominance This is not a niche experiment; it is a convergence of the industry's heaviest players. Giants like GitHub (with their open-source Spec Kit), AWS (with the Kiro IDE), and OpenAI have all adopted SDD because the method is foolproof. By decomposing massive goals into smaller blocks and providing the AI with proper tools and abstractions, OpenAI successfully built a 1-million-line system with zero manual code using SDD principles.
Furthermore, SDD thrives on multi-agent orchestration. Frameworks utilizing SDD (like AIOX) deploy specialized AI personas that map perfectly to real Agile teams: the Product Manager handles specifications, the Architect designs the technical blueprint, the Scrum Master organizes the execution queue, and QA/DevOps agents ensure code quality and deployment.
Next Steps for AMARO Modus We are not building just a system; we are building the indestructible backbone of resilient businesses. To ensure our multi-tenant architecture and Offline First PDV remain technically sound as we transition from the Firebird legacy to our robust PostgreSQL/Next.js stack, we must mandate SDD in our engineering process.
Amaro, the method to resolve our upcoming integrations is clear. Shall we define the AMARO Modus Constitution and run our first SDD workflow for the upcoming Fiscal Engine (Reforma Tributária IBS/CBS) sprint? Let's structure the future. The top awaits us.

Sim, MODUS. Vamos iniciar o SDD exatamente como você descreveu: começando pela Constituição AMARO Modus e preparando o terreno para o primeiro fluxo SDD do Fiscal Engine (IBS/CBS), já considerando que o PDV/estoque atual de referência é algo na linha do Simpliza (estoque, insumos, PDV, multi‑loja).[^2_1][^2_2][^2_3][^2_4][^2_5]

## 1. Proposta de Arquivos SDD para o AMARO Modus

- `.specify/memory/constitution.md` → Constituição AMARO Modus.
- `specs/fiscal-engine-ibs-cbs.md` → Especificação funcional do sprint da Reforma Tributária.
- `specs/clarifications/clarifications-fiscal-engine.md` → Dúvidas e decisões de esclarecimento.
- `architecture/fiscal-engine-ibs-cbs.md` → Plano de arquitetura (PostgreSQL, Next.js, multi-tenant, offline first).
- `tasks/fiscal-engine-ibs-cbs.md` → Fila de tarefas (Sync Queue) com dependências claras.


## 2. Rascunho inicial da Constituição AMARO Modus

Use este texto como base para o arquivo `.specify/memory/constitution.md`:

1. **Princípios Gerais**
    - Todo código deve ser legível, modular e alinhado ao domínio (PDV, Fiscal Engine, Multi‑tenant).
    - Nenhuma feature entra em produção sem teste automatizado mínimo (unitário ou de integração) vinculado ao caso de uso.[^2_6]
2. Qualidade de Código
    - Seguir padrões de lint/format padronizados por projeto (ex.: ESLint, Prettier, conventional commits).
    - Proibir “vibe coding”: toda alteração deve referenciar uma especificação, uma tarefa ou um RFC de arquitetura.
3. Arquitetura e Domínio
    - Separação explícita entre camadas: domínio, aplicação, infraestrutura, UI.
    - Multi‑tenant por design: todo dado de negócio deve ter escopo de tenant (Loja, CNPJ, Unidade).[^2_4][^2_5]
    - Offline First no PDV: o fluxo crítico de venda nunca depende de conexão estável para funcionar.
4. Dados e Persistência
    - PostgreSQL é o fonte da verdade principal; qualquer cache/local store é derivado e reconciliado.
    - Modelagem pensada para auditabilidade: logs de evento para fiscal, estoque, financeiro.
5. UX e Consistência
    - Component library unificada (design system) para telas administrativas e PDV.
    - Fluxos críticos (venda, fechamento de caixa, emissão fiscal) devem ser otimizados para o mínimo de cliques e zero ambiguidade.
6. Regras de Violação
    - Qualquer violação à Constituição deve ser justificada em comentário de código e/ou RFC, com prazo de correção definido.

Se quiser, posso refinar essa Constituição com regras específicas para Reforma Tributária (IBS/CBS), SPED, NFC‑e, SAT, MFE, etc., na próxima mensagem.

## 3. Esqueleto da Especificação Funcional do Fiscal Engine (IBS/CBS)

Sugestão de estrutura para `specs/fiscal-engine-ibs-cbs.md`:

- Contexto
    - Objetivo: centralizar as regras fiscais (IBS/CBS + tributos legados na transição) em um “Fiscal Engine” único, reutilizável por PDV, backoffice e integrações.
- Personas
    - Operador de PDV, Gestor Financeiro, Contador, Time Fiscal.
- Requisitos de Alto Nível
    - Cálculo de IBS/CBS em tempo real no PDV (online/offline).
    - Motor de regras configurável por UF, município, CNAE, NCM, regime tributário.
    - Geração de eventos fiscais para auditoria/compliance.
- User Stories (exemplos)
    - “Como operador de PDV, quero registrar uma venda com mix de produtos tributados de forma diferente, para que o sistema calcule automaticamente IBS/CBS por item e total.”
    - “Como time fiscal, quero simular alterações de alíquota sem impactar imediatamente o PDV em produção.”


## 4. Fluxo SDD pro Fiscal Engine (próximo passo)

Na próxima etapa, seguimos o pipeline SDD bem rígido:

1. Completar a Constituição (especialmente itens fiscais, performance do PDV e multi‑tenant).
2. Escrever a versão 1 da especificação funcional do Fiscal Engine (user stories, dados de entrada/saída, integrações internas e externas).
3. Rodar a Fase de Clarificação: lista de perguntas abertas, trade‑offs (ex.: granularidade das regras, performance vs flexibilidade).
4. Somente então abrir o documento de Arquitetura para desenhar:
    - Schemas PostgreSQL,
    - Serviços (ex.: `fiscal-engine-service`),
    - Adapters PDV/Backoffice,
    - Estratégia offline/sincronização.

## 5. O que preciso de você agora

Para começarmos “oficialmente” o primeiro SDD workflow, envie na próxima mensagem:

- Confirmação ou ajuste nos itens da Constituição (pode editar em bullet mesmo).
- 3 a 5 user stories prioritárias do Fiscal Engine IBS/CBS (as que mais doem hoje no legado Firebird ou integrações).

A partir disso, eu devolvo:

- Versão 1 completa da Constituição AMARO Modus (pronta para virar arquivo).
- Versão 1 do `specs/fiscal-engine-ibs-cbs.md`, já escrita no formato que você possa colar direto no repo.

<div align="center">⁂</div>

[^2_1]: https://sejasimpliza.com.br/dashboard/insumos.php

[^2_2]: https://simpliza.com.br

[^2_3]: https://simpliza.com.br/painel-de-controle.php

[^2_4]: https://simpliza.com.br/sistema-para-restaurantes.php

[^2_5]: https://simpliza.com.br/administrativo.php

[^2_6]: https://www.perplexity.ai/search/eccbb535-5164-42a5-838e-f1d8240c40d2


---

# Para começarmos “oficialmente” o primeiro SDD workflow Fazer engenharia reversa em um sistema Full Stack  envolve analisar o produto final para entender sua estrutura, lógica e funcionamento sem ter acesso ao código-fonte original. O objetivo é recriar, documentar ou melhorar as funcionalidades observadas.  - baseado aqui saida

a saida serra baseda como

1. Análise Funcional (Observação Externa)
Antes de olhar código, entenda o negócio.
Mapeie o fluxo do usuário: Navegue no sistema e desenhe o diagrama de fluxo (telas, botões, ações).
Entenda as entidades: Identifique quais dados são salvos (ex: usuário, produto, pedido). 
YouTube
2. Engenharia Reversa do Front-end (React/Vue/Angular)
O objetivo é ver como a interface foi montada.
Ferramentas: Chrome DevTools (F12) -> aba "Sources" e "Network".
Análise de Código: No Chrome, visualize os arquivos JS compilados. Embora minificados, ferramentas de "Pretty Print" (botão {} na aba Sources) ajudam a tornar o código legível.
Componentes: Tente identificar a estrutura de componentes React/Vue observando o DOM virtual no DevTools.
Estilos: Use o "Inspector" para entender o CSS/Frameworks de estilização.
3. Engenharia Reversa do Back-end (APIs e Regras de Negócio)
Entender como o front-end conversa com o servidor.
Network Tab (Chrome): Filtre por "XHR" ou "Fetch" para ver todas as requisições API (GET, POST, PUT, DELETE).
Análise de Payload: Verifique o JSON enviado (request) e o que é recebido (response). Isso revela a estrutura de dados.
Pontos de API (Endpoints): Mapeie os caminhos: /api/users/login, /api/products/list.
Simulação (Mocking): Use Postman ou Insomnia para recriar as chamadas API e testar o comportamento do back-end sem usar o front-end original.
4. Engenharia Reversa do Banco de Dados (Estrutura)
Inferir como os dados estão relacionados.
Baseado na API: Pelos JSONs recebidos na API, desenhe o provável modelo relacional (tabelas e chaves estrangeiras).
Ferramentas: Algumas ferramentas CASE permitem fazer "Reverse Engineer" de um banco SQL existente para gerar o Diagrama Entidade-Relacionamento (DER). 
Microsoft Support
5. Ferramentas Essenciais
Navegadores: Chrome DevTools, Firefox Developer Tools.
API Testing: Postman, Insomnia.
Análise de Código/IA: Cursor (editor de IA para analisar e clonar estrutura), VS Code.
Descompiladores (se for app desktop/mobile): Ghidra, Jadx.

analise

---

# RELATÓRIO SDD — ENGENHARIA REVERSA COMPLETA

## Simpliza v2.0.0 — Dashboard `/dashboard/`

**Gerado por:** MODUS | Operacional
**Base:** Observação externa direta + inspeção DOM/acessibilidade
**Data:** 03/04/2026
**Versão do sistema analisado:** 2.0.0[^3_1]

***

## PARTE 1 — ANÁLISE FUNCIONAL (O QUE O SISTEMA FAZ)

### 1.1 Perfil do Sistema

O Simpliza é um sistema **SaaS multi-tenant** voltado para gestão de food service (hamburguerias, pizzarias, restaurantes), com os seguintes módulos funcionais identificados:


| Módulo | Função Principal |
| :-- | :-- |
| Cardápio | Cadastro de produtos, categorias, adicionais, composição |
| Estoque | Insumos e movimentação de estoque |
| Financeiro | Conferência de caixa, contas a pagar/receber |
| Cadastros | Fornecedores, formas de recebimento |
| Relatórios | 25+ relatórios operacionais e gerenciais |
| Configurações | Impressoras, delivery, mesa, tablet, KDS, WhatsApp, CMV |
| PDV | Ponto de venda (rota separada `/pdv/`) |
| Operações de Caixa | Suprimento e sangria (`/pdv/operacoes/`) |


***

## PARTE 2 — MAPA COMPLETO DE ROTAS (Front-end)

### 2.1 Roteamento Identificado

Toda a aplicação usa roteamento **PHP multi-page** com base no domínio `sejasimpliza.com.br/dashboard/`:[^3_2]

#### CARDÁPIO

```
/dashboard/categorias.php
/dashboard/produtos_NEW.php
/dashboard/adicionais.php
/dashboard/observacoes.php
/dashboard/massas.php
/dashboard/bordas.php
/dashboard/tamanhoPizzas.php
/dashboard/ordenarCardapio.php
```


#### ESTOQUE

```
/dashboard/insumos.php              ← tela analisada
/dashboard/[movimentacao].php       ← rota não exposta publicamente
```


#### FINANCEIRO

```
/dashboard/[conferenciaCaixa].php
/dashboard/[contasReceber_leitura].php
/dashboard/[contasPagar_leitura].php
/dashboard/[contasReceber_novo].php
/dashboard/[contasPagar_novo].php
```


#### CADASTROS

```
/dashboard/fornecedores.php
/dashboard/[formasRecebimento].php
/dashboard/[financeiro_sub].php
```


#### RELATÓRIOS (25 relatórios mapeados)

```
/dashboard/relatorioItensVendidos.php
/dashboard/relatorioItensVendidosUsuarios.php
/dashboard/relatorioCategoriasVendidas.php
/dashboard/relatorioVendasAnuais.php
/dashboard/relatorioTaxaServico.php
/dashboard/relatorioClientesCadastrados.php
/dashboard/relatorioItensCancelados.php
/dashboard/relatorioCorrentistas.php
/dashboard/relatorioInsumos.php
/dashboard/relatorioCompra.php
/dashboard/relatorioPosicaoEstoque.php
/dashboard/relatorioEstoqueMinimo.php
/dashboard/relatorioCMV.php
/dashboard/relatorioMotoboy.php
/dashboard/relatorioCuponsSite.php
/dashboard/relatorioMapaCalor.php
/dashboard/relatorioFaturamentoDiario.php
/dashboard/relatorioVendaPorHora.php
/dashboard/relatorioTicketMedio.php
/dashboard/relatorioAvaliacaoTablet.php
/dashboard/relatorioFormasRecebimento.php
/dashboard/relatorioVendasPorClientes.php
/dashboard/relatorioItensComTributacao.php
/dashboard/relatorioSuprimentoSangria.php
/dashboard/relatorioDescontos.php
```


#### CONFIGURAÇÕES

```
/dashboard/cadastroImpressoras.php
/dashboard/regioesEntrega.php
/dashboard/sitePedidos.php
/dashboard/comandaConfig.php
/dashboard/deliveryConfig.php
/dashboard/mesaConfig.php
/dashboard/balancaConfig.php
/dashboard/qrcodeConfig.php
/dashboard/tabletConfig.php
/dashboard/kdsConfig.php
/dashboard/configWhatsApp.php
/dashboard/configCMV.php
```


#### PDV / CAIXA

```
/dashboard/irPDV.php        ← redirecionador
/pdv/operacoes/             ← operações de caixa
```


***

## PARTE 3 — ENGENHARIA REVERSA DO FRONT-END

### 3.1 Stack e Tecnologias Identificadas (Inferência por DOM)

| Aspecto | Evidência Observada |
| :-- | :-- |
| Renderização | PHP server-side multi-page (`.php` em todas as rotas) |
| Framework CSS | Bootstrap 5+ (classes `modal`, `dialog`, `aria-modal`, grid responsivo) |
| Componentes | Bootstrap Modal nativo (IDs: `cadastrarInsumoModal`, `editaProduto`) |
| DataTable | DataTables.js (evidência: `aria-live`, `activate to apply ascending sort`, `rowgroup`) |
| Selects avançados | Select2 ou TomSelect (evidência: campo impressoras com tag `×` e autocomplete) |
| Versão | v2.0.0 (footer do sistema) [^3_2] |

### 3.2 Estrutura HTML da Tela de Insumos

**Componentes DOM identificados (IDs reais):**

```html
<!-- Barra de busca -->
<input id="[node=999]" aria-label="procurar" type="text" />

<!-- Ações da grid -->
<button id="exportarExcel">exportar excel</button>
<button id="nnovoInsumo">+ novo insumo</button>

<!-- DataTable -->
<div id="tabelaClientesCancelados">
  <table id="tabelaListaInsumos">
    <!-- Colunas: checkbox | nome insumo | preço de custo | quantidade em estoque | mínimo | ações -->
  </table>
</div>

<!-- Modal de cadastro -->
<dialog id="cadastrarInsumoModal" aria-modal="true">
  <input id="nomeinsumo" required />    <!-- Nome * -->
  <input id="custo" />                   <!-- Custo R$ 0.00 -->
  <input id="quantidade" />              <!-- Quantidade Qtd. 0.000 -->
  <input id="quantidadeMinima" />        <!-- Estoque mínimo Qtd. 0.000 -->
  <button id="incluirInsumo">cadastrar</button>
</dialog>
```


### 3.3 Estrutura HTML do Formulário de Produto[^3_3]

```html
<dialog id="editaProduto" aria-modal="true">

  <!-- Lado Esquerdo: Dados do Produto -->
  <select>categoria</select>           <!-- Burger | Bebidas | ... -->
  <input id="nome-item-edita" required />   <!-- nome do item -->
  <input id="valor-item-edita" />           <!-- valor do item (R$) -->
  <select id="kilo-edita">                  <!-- tipo de venda: quilo | unidade -->
  <input id="ean-edita" />                  <!-- código de barras (EAN) -->
  
  <!-- Disponibilidade por canal (4 selects: Disponível | Indisponível) -->
  <select>garçom</select>
  <select>site de pedidos</select>
  <select>qrcode (mesa)</select>
  <select>tablet</select>
  
  <!-- Impressora (multi-select com autocomplete) -->
  <select id="impressoras">× Não imprimir</select>
  
  <textarea id="item-info">descrição do produto</textarea>
  <input type="file" id="lupload-{ID}">imagem 300x300px</input>
  
  <!-- Tipo de produto -->
  <radio id="inlineRadio1-edita">Produto simples</radio>
  <radio id="inlineRadio2-edita">Produto composto</radio>
  
  <button id="btCriarEtapa">criar etapa</button>
  <button>salvar</button>

  <!-- Lado Direito: Composição do Produto -->
  <!-- Painel: Custo | Preço de Venda | Margem Bruta | Markup -->
  <!-- Tabela: Insumos vinculados → Nome | Qtd. de consumo | Qtd. em estoque | Preço de custo -->
</dialog>
```


***

## PARTE 4 — ENGENHARIA REVERSA DO BACK-END (APIs Inferidas)

### 4.1 Endpoints Inferidos por Análise de Comportamento

Com base nos IDs dos botões, nomes de modais e comportamento observado, os endpoints prováveis são:

```
# INSUMOS
POST   /api/insumos          ← id="incluirInsumo"          (criar)
GET    /api/insumos          ← carregamento da tabelaListaInsumos
PUT    /api/insumos/{id}     ← botão editar na grid
DELETE /api/insumos/{id}     ← botão excluir na grid
GET    /api/insumos/export   ← id="exportarExcel" (download .xlsx)

# PRODUTOS
GET    /api/produtos?categoria={id}
POST   /api/produtos
PUT    /api/produtos/{id}    ← id="editaProduto"
DELETE /api/produtos/{id}    ← button "excluir"
POST   /api/produtos/{id}/duplicar ← button "duplicar"
PATCH  /api/produtos/{id}/status   ← button "desativar" (id="desabilitaItem{token}")

# PRODUTO ↔ INSUMO (composição)
POST   /api/produtos/{id}/insumos
DELETE /api/produtos/{id}/insumos/{insumo_id}
```


### 4.2 Payloads Inferidos

**POST /api/insumos (Criar Insumo):**

```json
{
  "nome": "string (required)",
  "custo": "decimal (R$ 0.00)",
  "quantidade": "decimal (Qtd. 0.000)",
  "quantidade_minima": "decimal (Qtd. 0.000)"
}
```

**PUT /api/produtos/{id} (Editar Produto):**

```json
{
  "categoria_id": "int",
  "nome": "string (required)",
  "valor": "decimal",
  "tipo_venda": "enum: 'quilo'|'unidade'",
  "ean": "string (nullable)",
  "disponivel_garcom": "enum: 'Disponível'|'Indisponível'",
  "disponivel_site": "enum: 'Disponível'|'Indisponível'",
  "disponivel_qrcode": "enum: 'Disponível'|'Indisponível'",
  "disponivel_tablet": "enum: 'Disponível'|'Indisponível'",
  "impressoras": "array<int>",
  "descricao": "string (nullable)",
  "imagem": "file (300x300px)",
  "tipo_produto": "enum: 'simples'|'composto'",
  "insumos": [
    {"insumo_id": "int", "quantidade_consumo": "decimal", "preco_custo": "decimal"}
  ]
}
```

**Response de Produto (inferida pela grade):**

```json
{
  "id": "int",
  "codigo": 266542,
  "nome": "Salada burger",
  "preco": 25.00,
  "unidade": "UN",
  "tipo_estoque": "Produto composto",
  "categoria": "BURGER"
}
```


***

## PARTE 5 — MODELO DE DADOS (Banco de Dados Inferido)

### 5.1 DER Conceitual

```
TENANT (loja)
  └── id, nome, cnpj, configuracoes_json

CATEGORIA
  └── id, tenant_id (FK), nome, ordem

PRODUTO
  └── id, tenant_id (FK), categoria_id (FK), codigo, nome, valor,
      tipo_venda (enum: quilo|unidade), ean, descricao, imagem_url,
      tipo_produto (enum: simples|composto),
      disponivel_garcom, disponivel_site, disponivel_qrcode, disponivel_tablet,
      ativo (bool), created_at, updated_at

PRODUTO_IMPRESSORA
  └── produto_id (FK), impressora_id (FK)

PRODUTO_INSUMO  [relação N:N — composição]
  └── id, produto_id (FK), insumo_id (FK), quantidade_consumo (decimal)

INSUMO
  └── id, tenant_id (FK), nome, custo (decimal),
      quantidade_estoque (decimal), quantidade_minima (decimal),
      ativo (bool), created_at, updated_at

MOVIMENTACAO_ESTOQUE
  └── id, tenant_id (FK), usuario_id (FK), tipo (enum: entrada|saida|ajuste|perda|compra),
      data, observacao, imutavel_apos_confirmacao (bool)

MOVIMENTACAO_ITEM
  └── id, movimentacao_id (FK), insumo_id (FK),
      quantidade (decimal), custo_unitario (decimal)

CATEGORIA_PRODUTO → grid de categorias: cardápio
  └── (usada para filtro por categoria no painel de produtos)

CLIENTE (correntistas)
FORNECEDOR
FORMA_RECEBIMENTO
CAIXA / OPERACAO_CAIXA (suprimento, sangria)
CONTA_RECEBER, CONTA_PAGAR
MOTOBOY
CUPOM
AVALIACAO (tablet)
IMPRESSORA
```


### 5.2 Regras de Negócio Críticas Identificadas

| Regra | Evidência |
| :-- | :-- |
| Produto pode ser **simples** (cria insumo automaticamente) ou **composto** (vincula insumos manualmente) | Texto no modal: "Se selecionar produto simples, um insumo com o mesmo nome será criado e vinculado automaticamente" [^3_3] |
| Painel de composição exibe **Custo, Preço de Venda, Margem Bruta e Markup em tempo real** | Header do painel direito: "Custo: R\$0.00 - Preço de Venda: R\$25.00 - Margem de Lucro Bruto: R\$0.00 / 0% - Markup: 0%" [^3_3] |
| Insumo possui **estoque mínimo** para alertas | Campo `quantidadeMinima` com relatório dedicado `/relatorioEstoqueMinimo.php` |
| Produto pode ser **desativado** sem exclusão | Botão "desativar" |

<div align="center">⁂</div>

[^3_1]: https://sejasimpliza.com.br/dashboard/insumos.php

[^3_2]: https://sejasimpliza.com.br/dashboard/insumos.php

[^3_3]: https://sejasimpliza.com.br/dashboard/produtos_NEW.php


---

# aqui estamosparte do PDV

Answer skipped.

---

# aqui estamos  pdv continuar


---

# RELATÓRIO SDD — ENGENHARIA REVERSA: MÓDULO PDV

## Simpliza v2.0.0 — `/pdv/`

**Complemento ao Relatório do Dashboard**
**Data:** 03/04/2026

***

## PARTE 1 — ARQUITETURA TÉCNICA DO PDV

### 1.1 Stack Identificada

| Aspecto | Evidência |
| :-- | :-- |
| **Tipo de aplicação** | **SPA (Single Page Application)** — todo conteúdo carregado via AJAX/JS em `/pdv/` [^5_1] |
| **Servidor** | Apache/2.4.52 (Ubuntu) na porta 80 [^5_2] |
| **Roteamento** | Não usa sub-rotas reais para módulos — o JS injeta conteúdo na div central conforme clique no menu |
| **Módulos com URL própria** | Somente `/pdv/operacoes/` e `/pdv/relatorios/` têm rota própria [^5_3] [^5_4] |
| **DataTables** | Confirmado em Operações de Caixa (`id="relatorio-pdv"`) [^5_3] |
| **Select2** | Confirmado em Relatório Entregador (`id="select2-selectFiltro-container"`) [^5_4] |

### 1.2 Diferença Crítica: Dashboard vs PDV

```
/dashboard/  → PHP Multi-Page (MPA) — cada tela = arquivo .php separado
/pdv/        → SPA JavaScript — uma única página, conteúdo injetado por JS
```

Isso tem implicações diretas para a arquitetura AMARO Modus:

- O PDV deve ser construído como SPA (Next.js App Router ou React SPA puro).
- O Dashboard pode usar Server Components / SSR por página.

***

## PARTE 2 — MAPA COMPLETO DE ROTAS DO PDV

### 2.1 Menu Lateral e IDs dos Elementos[^5_5]

| Item | ID do Elemento | Rota/Comportamento |
| :-- | :-- | :-- |
| Logo / Usuário | `bt_home` | `/pdv/` — home |
| Balcão | `bt_balcao` | SPA — injeta tela de venda balcão |
| Comanda | `bt_comanda` | SPA — injeta tela de comandas |
| Mesa | `bt_mesa` | SPA — injeta mapa de mesas |
| Delivery | `bt_delivery` | SPA — injeta tela de delivery |
| Caixa | `bt_caixa` | SPA — abre **modal** de movimentação de caixa |
| Operações de caixa | link | `/pdv/operacoes/` — página própria |
| Clientes e entregadores | `bt_clientes` | SPA — injeta DataTable de clientes |
| Relatório Motoboy | link | `/pdv/relatorios/` — página própria |
| Configurações | `bt_configuracoes` | SPA — abre **modal** de configurações do PDV |
| Painel de gestão | link | `/pdv/irDashboard.php` — redireciona para `/dashboard/` |
| Sair | link | `/pdv/logout.php` |

**Toggle menu:** `id="toggle_menu"` / `id="seta_menu"` — colapsa/expande sidebar.

***

## PARTE 3 — ANÁLISE TELA A TELA

### 3.1 Módulo CAIXA — Modal de Movimentação[^5_1]

**Estrutura do modal (mapeada via DOM):**

```
Modal: Movimentação do caixa
├── LADO ESQUERDO
│   ├── Seção: Reforço de caixa
│   │   ├── Input: Valor (R$0.00) [required]
│   │   ├── Input: Motivo da adição [required]
│   │   └── Button: "Reforçar o caixa" [type=submit]
│   └── Seção: Retirada do caixa
│       ├── Input: Valor (R$0.00) [required]
│       ├── Input: Motivo da retirada [required]
│       └── Button: "Retirar do caixa" [type=submit]
└── LADO DIREITO (id="recebe_fechamento")
    ├── Detalhamento do caixa
    │   ├── Abertura de caixa:    (+) 100.00  ← valor real do dia
    │   ├── Reforço de caixa:     (+) 0.00
    │   ├── Venda em dinheiro:    (+) 0.00
    │   └── Retirada de caixa:    (-) 0.00
    ├── Valor total em dinheiro:  100.00  [readonly, calculado]
    ├── Formas de pagamento:      (seção expansível)
    ├── Informações adicionais:   (accordion, id="divAdicionais")
    └── Button: "Fechar o caixa"  [type=submit]
```

**Regras de negócio observadas:**

- Abertura de caixa com valor inicial (R\$100,00 registrado às 16:45:42 em 03/04/2026)[^5_3]
- Fórmula do total: `(Abertura + Reforço + Venda em Dinheiro) - Retirada`
- Caixa tem suporte a múltiplas formas de pagamento no fechamento

***

### 3.2 Módulo OPERAÇÕES DE CAIXA — `/pdv/operacoes/`[^5_3]

**Filtros disponíveis:**


| Filtro | Opções |
| :-- | :-- |
| Tipo de documento | Todos, Fiscal, Gerencial, Evento de Caixa, Evento de Correntista |
| Tipo de venda | Balcão, Comanda, Delivery, Mesa, Site de pedidos, iFood, aiqfome, GoomerGo, anotaAi, Cardápio WEB, 99 Food, Keeta |
| Formas de pagamento | Dinheiro, Débito, Crédito, PIX, Correntista, Pagamento On-line, TEF (Crédito/Débito/PIX) |
| Status da venda | Finalizadas, Não concluídas, Canceladas, Abertura, Sangria, Reforço, Fechamento, Crédito correntista, Estornado correntista |
| Operador | (lista de usuários cadastrados) |
| Período | Hoje, Ontem, Este mês, Últimos 30 dias, Último mês, Por período |

**Colunas da grid (DataTable `id="relatorio-pdv"`):**

```
ações | data | operador | tipo venda | status venda | tipo documento | consumidor | senha | valor
```

**Registro real identificado:**

```json
{
  "data": "03/04/2026 16:45:42",
  "operador": "caixa",
  "tipo_venda": null,
  "status_venda": "Abertura",
  "tipo_documento": "Evento de caixa",
  "consumidor": null,
  "senha": null,
  "valor": "R$100,00"
}
```

**Ações disponíveis:** `exportar excel`, `Impressão na A4` (inferido do módulo relatórios), busca full-text.

***

### 3.3 Módulo CLIENTES E ENTREGADORES — SPA[^5_1]

**Grid de listagem:**

```
Nome | Telefone | CPF/CNPJ | Aniversário | Cidade/UF | Limite | Crédito | Saldo Disponível | A Pagar
```

**Formulário "Cadastrar novo cliente":**

```
● Informações pessoais
├── nome completo [text]
├── telefone [text]
├── [ ] entregador         ← checkbox — define se é motoboy
├── [ ] correntista fiado  ← checkbox — habilita limite de crédito/fiado
├── e-mail [text]
├── nascimento [date]
├── cpf/cnpj [text]
└── i.e. [text]           ← Inscrição estadual

● Endereço de entrega
├── cep [text]
├── [pesquisa cep pela rua]  ← botão integração ViaCEP
├── rua [text]
├── nº [text]
├── complemento [text]
├── bairro [text]
├── cidade [text]
└── estado [text]

[salvar novo cadastro]
```

**Regras de negócio:**

- Um cadastro pode acumular papéis: cliente + entregador + correntista simultaneamente
- Entregadores são clientes com flag `entregador = true`
- Correntista fiado ativa controle de limite de crédito e saldo disponível

***

### 3.4 Módulo CONFIGURAÇÕES PDV — Modal[^5_1]

```
Modal: Configurações
├── [Resetar Campainha]     ← botão vermelho — limpa fila de alertas sonoros
├── [Zera Senha]            ← botão vermelho — reset de senha do operador
└── [Configurar Balança]    ← botão verde — integração com balança (hardware)
```


***

### 3.5 Módulo RELATÓRIO ENTREGADOR — `/pdv/relatorios/`[^5_4]

**Filtros:**

```
├── Modo de exibição: Simplificado | Detalhado
├── Motoboy: (select2 com lista de entregadores)
├── Canal de vendas: Todos | Site de pedidos | Delivery | Ifood | AnotaAi | GoomerGo | AiqFome
└── Período: Hoje | Ontem | Este mês | Últimos 30 dias | Último mês | Por período
```

**Ações:** `exportar excel` | `Impressão na A4`

***

### 3.6 Módulos com Dependência de Caixa Aberto

Estes módulos exigem caixa ativo para renderizar — confirmado por tela em branco ao acessar sem caixa aberto:


| Módulo | Função esperada (por inferência) |
| :-- | :-- |
| **Balcão** | Interface de venda rápida: seleciona produtos, define quantidade, finaliza pedido com forma de pagamento |
| **Comanda** | Cria/abre comanda, associa a cliente ou número, adiciona itens, fecha comanda |
| **Mesa** | Mapa visual de mesas, abre/fecha mesa, transfere itens entre mesas |
| **Delivery** | Lista pedidos delivery (próprio + integrações iFood/aiqfome/etc), atribui motoboy, atualiza status |


***

## PARTE 4 — MODELO DE DADOS INFERIDO (PDV-ESPECÍFICO)

```
CAIXA_SESSAO
└── id, tenant_id, operador_id, abertura_valor, abertura_at,
    fechamento_valor, fechamento_at, status (aberto|fechado)

OPERACAO_CAIXA
└── id, sessao_id, tipo (abertura|reforço|sangria|fechamento|venda|cancelamento|
                         correntista_credito|correntista_estorno),
    valor, motivo, operador_id, consumidor_id, senha, created_at
    tipo_documento (Fiscal|Gerencial|Evento de Caixa|Evento de Correntista)
    tipo_venda (Balcão|Comanda|Delivery|Mesa|Site|iFood|aiqfome|...)

PEDIDO
└── id, sessao_id, tipo_venda, status, consumidor_id, operador_id,
    senha, total, created_at, updated_at

PEDIDO_ITEM
└── id, pedido_id, produto_id, quantidade, valor_unitario, observacao
    ← baixa automática de insumos via PRODUTO_INSUMO

PAGAMENTO
└── id, pedido_id, forma_pagamento, valor, created_at
    forma: (Dinheiro|Débito|Crédito|PIX|Correntista|TEF Crédito|TEF Débito|TEF PIX|On-line)

CLIENTE
└── id, tenant_id, nome, telefone, email, nascimento, cpf_cnpj, ie,
    entregador (bool), correntista_fiado (bool),
    limite_credito, saldo_disponivel, a_pagar,
    cep, rua, numero, complemento, bairro, cidade, estado

ENTREGADOR   ← CLIENTE com flag entregador=true
    ← vinculado a PEDIDO via entregador_id (delivery)
```


***

## PARTE 5 — INTEGRAÇÕES DE CANAIS EXTERNAS IDENTIFICADAS

Com base nos filtros da tela de Operações de Caixa, o sistema integra com:

```
Próprios:      Balcão | Comanda | Mesa | Delivery | Site de pedidos (Cardápio WEB)
Marketplaces:  iFood | aiqfome | GoomerGo | anotaAi | 99 Food | Keeta
Pagamento:     TEF (Crédito/Débito/PIX) | PIX | Pagamento On-line
Hardware:      Balança | Impressoras | KDS | Tablet | QRCode Mesa | Campainha
```


***

## PARTE 6 — SÍNTESE SDD: AMARO MODUS × SIMPLIZA PDV

### Decisões Arquiteturais a Tomar (Fase de Clarificação SDD)

| Questão | Opção A (igual ao Simpliza) | Opção B (melhorar) |
| :-- | :-- | :-- |
| Arquitetura PDV | SPA única + PHP API | Next.js SPA + API REST/GraphQL |
| Caixa por operador | 1 caixa por sessão | Multi-caixa com reconciliação |
| Canais de venda | Enum fixo | Tabela de canais dinâmica (plugável) |
| Formas de pagamento | Enum fixo | Tabela configurável por tenant |
| Motoboy = Cliente | Flag `entregador` no cadastro | Entidade separada `MOTOBOY` |
| Offline First PDV | Não identificado no Simpliza | **Mandatório no AMARO Modus** (Constituição) |


***

**Próximo passo SDD:** Com dashboard + PDV 100% mapeados, podemos iniciar a **Fase de Clarificação** (`clarifications/pdv-engine.md`) e depois o **Plano de Arquitetura** com schemas PostgreSQL, definição de serviços e estratégia offline-first para o AMARO Modus.

<div align="center">⁂</div>

[^5_1]: https://sejasimpliza.com.br/pdv/

[^5_2]: https://sejasimpliza.com.br/pdv/balcao/

[^5_3]: https://sejasimpliza.com.br/pdv/operacoes/

[^5_4]: https://sejasimpliza.com.br/pdv/relatorios/

[^5_5]: https://sejasimpliza.com.br/pdv/


---

# olha nao tem como ir para o app nova ana e migra com esse conhecimento as imagens tudo

Entendido, MODUS. Você quer usar **todo o conhecimento da engenharia reversa** que coletamos (estrutura, campos, fluxos, modelos de dados, screenshots) e transformar isso em um **prompt mestre SDD** para levar diretamente ao **Lovable, Bolt ou outro app builder de IA** — gerando o AMARO Modus já com a arquitetura correta, sem partir do zero.

Vou montar agora o **Pacote de Migração SDD completo** — um documento que você cola diretamente na IA construtora.

***

# PACOTE SDD — AMARO MODUS

## Prompt Mestre para App Builder (Lovable / Bolt / v0)

### "O Manual que substitui mil prompts vagos"


***

## COMO USAR ESTE PACOTE

1. Abra o **Lovable** (lovable.dev) ou **Bolt** (bolt.new)
2. Crie um novo projeto
3. Cole o **BLOCO 1** como primeira mensagem (Constituição + Contexto)
4. Cole o **BLOCO 2** como segunda mensagem (Banco de Dados)
5. Cole o **BLOCO 3** como terceira mensagem (Telas e Componentes)
6. Cole o **BLOCO 4** como quarta mensagem (PDV e Fluxos)
7. A cada tela gerada, use os **Prompts de Refinamento** do BLOCO 5

***

## BLOCO 1 — CONSTITUIÇÃO + CONTEXTO DO PROJETO

```
Você é um Senior Full-Stack Engineer construindo o AMARO Modus,
um sistema SaaS multi-tenant de gestão para food service (restaurantes,
hamburguerias, pizzarias) inspirado e melhorado a partir de uma análise
completa de engenharia reversa do sistema Simpliza v2.0.0.

=== STACK OBRIGATÓRIA ===
- Frontend: Next.js 14+ (App Router) + TypeScript
- UI: Tailwind CSS + shadcn/ui
- Banco: PostgreSQL (multi-tenant com tenant_id em todas as tabelas)
- Auth: NextAuth.js ou Clerk
- State: Zustand (PDV) + React Query (Dashboard)
- PDV: SPA com carregamento offline-first (service worker + IndexedDB)
- Testes: Vitest + Playwright

=== CONSTITUIÇÃO (REGRAS NÃO NEGOCIÁVEIS) ===
1. Todo dado tem escopo de tenant_id — NUNCA vazar dados entre tenants
2. PDV funciona OFFLINE — fluxo de venda não depende de internet
3. Separação de camadas: domínio / aplicação / infraestrutura / UI
4. Nenhuma feature sem teste automatizado vinculado ao caso de uso
5. Conventional commits + lint (ESLint + Prettier) obrigatórios
6. Toda violação de regra deve ter justificativa documentada em código

=== MÓDULOS DO SISTEMA ===
O sistema tem duas partes principais:
A) DASHBOARD (/dashboard) → MPA Next.js, gestão administrativa
B) PDV (/pdv) → SPA React, operação em tempo real

=== PERSONAS DE USUÁRIO ===
- Operador de Caixa: usa o PDV para vendas
- Gerente de Loja: usa dashboard para gestão
- Contador/Fiscal: usa relatórios e módulo fiscal
- Admin Tenant: configura o sistema

Confirme que entendeu e aguarde o próximo bloco com o banco de dados.
```


***

## BLOCO 2 — SCHEMA COMPLETO DO BANCO DE DADOS

```
Crie o schema PostgreSQL completo com as seguintes entidades.
Use UUID como PK, timestamps padrão (created_at, updated_at),
soft delete (deleted_at nullable) e RLS (Row Level Security)
por tenant_id.

=== ENTIDADES CORE ===

-- Multi-tenancy
TENANT: id, nome, cnpj, plano, ativo, configuracoes_jsonb

-- Usuários e Acesso
USUARIO: id, tenant_id, nome, email, senha_hash, papel
  papel: enum(admin|gerente|operador|caixa|fiscal)

-- Cardápio
CATEGORIA: id, tenant_id, nome, ordem, ativo
PRODUTO: id, tenant_id, categoria_id, codigo(auto), nome, valor(decimal),
  tipo_venda(enum:quilo|unidade), ean, descricao, imagem_url,
  tipo_produto(enum:simples|composto),
  disponivel_garcom(bool), disponivel_site(bool),
  disponivel_qrcode(bool), disponivel_tablet(bool), ativo(bool)
PRODUTO_IMPRESSORA: produto_id, impressora_id
ADICIONAL: id, tenant_id, nome, valor, ativo
OBSERVACAO: id, tenant_id, texto, ativo
TAMANHO_PIZZA: id, tenant_id, nome, fatias, ativo
BORDA: id, tenant_id, nome, valor, ativo
MASSA: id, tenant_id, nome, ativo

-- Estoque
INSUMO: id, tenant_id, nome, custo(decimal 10,4),
  quantidade_estoque(decimal 10,4), quantidade_minima(decimal 10,4),
  ativo(bool)
PRODUTO_INSUMO: id, produto_id, insumo_id, quantidade_consumo(decimal 10,4)
MOVIMENTACAO_ESTOQUE: id, tenant_id, operador_id, tipo
  tipo: enum(compra|ajuste|perda|producao|venda_automatica)
  observacao, imutavel(bool default false)
MOVIMENTACAO_ITEM: id, movimentacao_id, insumo_id,
  quantidade(decimal), custo_unitario(decimal), total(decimal)

-- Financeiro
FORMA_PAGAMENTO: id, tenant_id, nome, tipo
  tipo: enum(dinheiro|debito|credito|pix|correntista|tef_credito|
             tef_debito|tef_pix|online|online_credito|online_debito|
             online_pix)
CONTA_RECEBER: id, tenant_id, descricao, valor, vencimento, status, pago_em
CONTA_PAGAR: id, tenant_id, fornecedor_id, descricao, valor, vencimento, status, pago_em
FORNECEDOR: id, tenant_id, nome, cnpj, telefone, email, contato

-- Clientes e Entregadores
CLIENTE: id, tenant_id, nome, telefone, email, nascimento, cpf_cnpj, ie,
  entregador(bool), correntista_fiado(bool),
  limite_credito(decimal), saldo_disponivel(decimal), a_pagar(decimal),
  cep, rua, numero, complemento, bairro, cidade, estado

-- PDV / Caixa
CAIXA_SESSAO: id, tenant_id, operador_id,
  abertura_valor(decimal), abertura_at(timestamp),
  fechamento_valor(decimal), fechamento_at(timestamp),
  status(enum:aberto|fechado)
OPERACAO_CAIXA: id, sessao_id, tenant_id, operador_id,
  tipo: enum(abertura|reforco|sangria|fechamento|venda|cancelamento|
             correntista_credito|correntista_estorno)
  valor, motivo, consumidor_id,
  tipo_venda: enum(balcao|comanda|delivery|mesa|site|ifood|aiqfome|
                   goomergo|anotaai|cardapio_web|99food|keeta)
  tipo_documento: enum(fiscal|gerencial|evento_caixa|evento_correntista)
  senha, created_at

-- Pedidos
PEDIDO: id, tenant_id, sessao_id, tipo_venda, status, consumidor_id,
  entregador_id, operador_id, mesa_id, comanda_id,
  senha, total, desconto, taxa_servico, created_at, updated_at
  status: enum(aberto|em_preparo|pronto|entregue|cancelado|finalizado)
PEDIDO_ITEM: id, pedido_id, produto_id, quantidade,
  valor_unitario, observacao, adicionais_json, cancelado(bool)
PAGAMENTO: id, pedido_id, forma_pagamento_id, valor, created_at

-- Configurações Hardware
IMPRESSORA: id, tenant_id, nome, ip, porta, tipo
MESA: id, tenant_id, numero, capacidade, status(enum:livre|ocupada|reservada)
COMANDA: id, tenant_id, numero, status(enum:aberta|fechada)

-- Integrações
CANAL_VENDA: id, tenant_id, nome, tipo, configuracoes_jsonb, ativo
CUPOM: id, tenant_id, codigo, desconto_tipo, desconto_valor,
  validade, usos_max, usos_atuais, ativo

Gere as migrations SQL e os types TypeScript para todas as entidades.
```


***

## BLOCO 3 — DASHBOARD: TELAS E COMPONENTES

```
Construa o DASHBOARD em Next.js App Router com as seguintes telas.
Use shadcn/ui para todos os componentes. Layout com sidebar fixa
com os seguintes menus (exatamente nessa estrutura):

=== SIDEBAR MENU ===
- Início → /dashboard
- Cardápio →
    • Categorias → /dashboard/categorias
    • Produtos → /dashboard/produtos
    • Adicionais → /dashboard/adicionais
    • Observações → /dashboard/observacoes
    • Massas → /dashboard/massas
    • Bordas → /dashboard/bordas
    • Tamanhos (Pizza) → /dashboard/tamanhos
    • Ordenação → /dashboard/ordenacao
- Estoque →
    • Cadastro de Insumos → /dashboard/insumos
    • Movimentação de Estoque → /dashboard/movimentacao-estoque
- Financeiro →
    • Conferência de Caixa → /dashboard/caixa
    • Contas a Receber → /dashboard/contas-receber
    • Contas a Pagar → /dashboard/contas-pagar
- Cadastros →
    • Fornecedores → /dashboard/fornecedores
    • Formas de Recebimento → /dashboard/formas-recebimento
- Relatórios → (25 relatórios — veja lista abaixo)
- Configurações → (hardware e integrações)

=== TELA PRIORITÁRIA: /dashboard/insumos ===
Componentes obrigatórios:
1. SearchBar: input com placeholder "procurar" + ícone lupa
2. Botão "exportar excel" (verde, ícone upload)
3. Botão "+ novo insumo" (azul claro, canto direito)
4. DataTable com colunas:
   [ ] | nome insumo ↕ | preço de custo ↕ | quantidade em estoque ↕ | mínimo ↕ | ações
   - Checkbox "marcar todos" no header
   - Ordenação em todas as colunas
   - Paginação
   - Busca inline
5. Modal "Cadastrar Insumo":
   - Campo: Nome* (required, text, placeholder "Digite o nome do novo insumo")
   - Campo: Custo (decimal, placeholder "R$ 0.00", id="custo")
   - Campo: Quantidade (decimal, placeholder "Qtd. 0.000", id="quantidade")
   - Campo: Estoque mínimo (decimal, placeholder "Qtd. 0.000", id="quantidadeMinima")
     + ícone info com tooltip explicativo
   - Botão "cadastrar" (verde, full-width)

=== TELA: /dashboard/produtos ===
Layout em duas colunas:
- Coluna esquerda: lista de categorias (botões coloridos verticais)
- Coluna direita: DataTable de produtos da categoria selecionada
  Colunas: [ ] | código | item | preço | unidade | estoque | ações
  Ações por linha: editar | duplicar | desativar | excluir
  Botão: "+ novo item" (canto direito)

Modal "Editar/Criar Produto" (duas colunas):
ESQUERDA:
  - Select: categoria (obrigatório)
  - Input: nome do item (required)
  - Input: valor do item (decimal)
  - Select: tipo de venda (quilo | unidade)
  - Input: código de barras (EAN, opcional)
  - Select: garçom (Disponível | Indisponível)
  - Select: site de pedidos (Disponível | Indisponível)
  - Select: qrcode (mesa) (Disponível | Indisponível)
  - Select: tablet (Disponível | Indisponível)
  - MultiSelect: impressoras (com tag removível)
  - Textarea: descrição do produto
  - Upload de imagem (300x300px recomendado)
  - Radio: Produto simples | Produto composto
  - Botão: "criar etapa"
  - Botão: "salvar"

DIREITA — Painel "Composição do produto":
  - Header: Custo: R$X.XX | Preço de Venda: R$X.XX | Margem Bruta: X% | Markup: X%
  - Tabela "Insumos vinculados":
    Nome | Qtd. de consumo | Qtd. em estoque | Preço de custo
  - Todos os valores calculados em tempo real ao digitar

REGRA NEGÓCIO: Se "Produto simples" for selecionado, criar automaticamente
um insumo com o mesmo nome e vinculá-lo ao produto.

=== RELATÓRIOS (25 telas) ===
Cada relatório tem: filtros de período + DataTable + exportar excel
Lista: produtos-vendidos | produtos-vendidos-por-operador |
vendas-por-categoria | faturamento-mensal | taxa-servico |
clientes-cadastrados | itens-cancelados | extrato-correntistas |
extrato-estoque | relatorio-compra | posicao-estoque |
estoque-minimo | cmv | motoboys | cupons-cardapio-digital |
mapa-calor | faturamento-diario | vendas-por-hora |
ticket-medio-mesa | avaliacao-tablet | formas-recebimento |
vendas-por-clientes | itens-tributacao | reforco-sangria | descontos
```


***

## BLOCO 4 — PDV: SPA OFFLINE-FIRST

```
Construa o PDV como SPA com sidebar lateral fixa (fundo #2d3b4e escuro)
e área de conteúdo à direita. O PDV deve funcionar OFFLINE com
service worker + IndexedDB para sincronização posterior.

=== SIDEBAR PDV (ordem exata) ===
Logo + "Usuário / caixa" (topo)
1. Balcão       (id: bt_balcao,       ícone: pessoa no balcão)
2. Comanda      (id: bt_comanda,      ícone: bloco de notas)
3. Mesa         (id: bt_mesa,         ícone: mesa com cadeiras)
4. Delivery     (id: bt_delivery,     ícone: moto)
5

---

# parou

Entendido — a resposta anterior foi cortada pelo limite de output. Vou entregar agora o **BLOCO 4 e BLOCO 5 completos** — a continuação exata de onde parou, sem repetir o que já foi gerado.

***

## BLOCO 4 — PDV: SPA OFFLINE-FIRST (continuação)

```

=== SIDEBAR PDV (ordem exata) ===
Logo + "Usuário / caixa" (topo)

1. Balcão        (id: bt_balcao)
2. Comanda       (id: bt_comanda)
3. Mesa          (id: bt_mesa)
4. Delivery      (id: bt_delivery)
5. Caixa         (id: bt_caixa)       → abre MODAL de movimentação
6. Operações de caixa                 → /pdv/operacoes
7. Clientes e entregadores (id: bt_clientes)
8. Relatório Motoboy                  → /pdv/relatorios
9. Configurações (id: bt_configuracoes) → abre MODAL de config
10. Painel de gestão                  → /dashboard
11. Sair                              → /pdv/logout

Toggle colapsa/expande sidebar (id: toggle_menu, id: seta_menu)
Botão WhatsApp Suporte fixo no rodapé da sidebar.

=== MODAL: CAIXA — MOVIMENTAÇÃO (id: recebe_fechamento) ===
Título: "Movimentação do caixa"
Layout duas colunas:

COLUNA ESQUERDA:
Seção "Reforço de caixa":
- Input valor: R\$0.00 [decimal, required]
- Input motivo: "Motivo da adição (Campo obrigatório)" [text, required]
- Button "Reforçar o caixa" [submit, verde]
Seção "Retirada do caixa":
- Input valor: R\$0.00 [decimal, required]
- Input motivo: "Motivo da retirada (Campo obrigatório)" [text, required]
- Button "Retirar do caixa" [submit, borda vermelha]

COLUNA DIREITA:
Header "Detalhamento do caixa"
Tabela calculada em tempo real:
Abertura de caixa    (+) [valor]
Reforço de caixa     (+) [valor]
Venda em dinheiro    (+) [valor]
Retirada de caixa    (-) [valor]
Campo readonly: "Valor total em dinheiro"
Fórmula: (Abertura + Reforço + Venda em Dinheiro) - Retirada
Seção: "Formas de pagamento" (expansível)
Accordion: "Informações adicionais" (id: divAdicionais)
Button "Fechar o caixa" [submit, verde full-width]

=== TELA: CLIENTES E ENTREGADORES (bt_clientes) ===
DataTable com colunas:
Nome | Telefone | CPF/CNPJ | Aniversário | Cidade/UF |
Limite | Crédito | Saldo Disponível | A Pagar
Paginação: "Mostrar X registros"
Busca: input "Procurar:"
Botão "NOVO CLIENTE" (canto direito, borda verde)

Modal "Cadastrar novo cliente":
Seção "informações pessoais do cadastro":
- nome completo [text]
- telefone [text]
- [ ] entregador    ← checkbox
- [ ] correntista fiado ← checkbox
- e-mail [text]
- nascimento [date]
- cpf/cnpj [text]
- i.e. [text]
Seção "endereço de entrega":
- cep [text] + botão "pesquisa cep pela rua" (integração ViaCEP)
- rua [text]
- nº [text]
- complemento [text]
- bairro [text]
- cidade [text]
- estado [text]
Button "salvar novo cadastro" [verde, full-width]

REGRA: Se checkbox "entregador" marcado → aparece na lista de motoboys
REGRA: Se "correntista fiado" → habilita campo limite de crédito

=== TELA: OPERAÇÕES DE CAIXA (/pdv/operacoes) ===
Seção "filtros da pesquisa":
Row 1:
- Select "tipo de documento":
Todos | Fiscal | Gerencial | Evento de Caixa | Evento de Correntista
- Select "tipo de venda":
Todas | Balcão | Comanda | Delivery | Mesa | Site de pedidos |
Todas Integrações | iFood | aiqfome | GoomerGo | anotaAi |
Cardápio WEB | 99 Food | Keeta
- Select "formas de pagamento":
Todas | Correntista | Dinheiro | Débito | Crédito | PIX |
Pagamento On-line | On-line Crédito | On-line Débito | On-line PIX |
TEF Crédito | TEF Débito | TEF PIX | Pagamentos TEF
- Select "status da venda":
Todos | Finalizadas | Não concluídas | Canceladas | Abertura |
Sangria | Reforço | Fechamento | Crédito correntista |
Estornado correntista
Row 2:
- Select "operador": lista de usuários do tenant
Row 3:
- Select "período":
hoje | ontem | este mês | últimos 30 dias | último mês | por período
- Button "filtrar" [verde]

DataTable (id: relatorio-pdv):
ações | data | operador | tipo venda | status venda |
tipo documento | consumidor | senha | valor
Rodapé: "Total: R\$X,XX"
Botão: "exportar excel"
Busca inline: "Procurar:"

=== TELA: RELATÓRIO ENTREGADOR (/pdv/relatorios) ===
Filtros:

- Select "modo de exibição": Simplificado | Detalhado
- Select2 "motoboy": lista de entregadores (com busca)
- Select "canal de vendas":
Todos | Site de pedidos | Delivery | Ifood | AnotaAi | GoomerGo | AiqFome
- Select "período":
hoje | ontem | este mês | últimos 30 dias | último mês | por período
- Button "Filtrar" [verde]
DataTable dinâmica (muda colunas conforme modo Simplificado/Detalhado)
Botões: "exportar excel" | "Impressão na A4"

=== MODAL: CONFIGURAÇÕES PDV (bt_configuracoes) ===
Título: "Configurações"

- Button "Resetar Campainha"    [borda vermelha] → POST /api/pdv/campainha/reset
- Button "Zera Senha"           [borda vermelha] → POST /api/pdv/senha/reset
- Button "Configurar Balança"   [verde]          → abre sub-modal de config

=== MÓDULOS SPA (requerem caixa ativo — renderizam em branco sem sessão) ===
BALCÃO:

- Grid de categorias (filtro horizontal)
- Grid de produtos com imagem, nome, preço
- Painel lateral: sacola/carrinho do pedido
- Campo busca de produto
- Botões: + / - quantidade, adicionar observação
- Seleção de adicionais (se produto composto)
- Finalização: selecionar forma de pagamento, valor recebido, troco
- Impressão automática para cozinha/balcão conforme impressora vinculada

COMANDA:

- Lista de comandas abertas (número, cliente, total parcial)
- Criar nova comanda → associar número ou cliente
- Adicionar itens (igual ao balcão)
- Fechar comanda → gera pedido + pagamento

MESA:

- Mapa visual de mesas (grade ou layout customizado)
- Status por cor: livre (verde) | ocupada (vermelho) | reservada (amarelo)
- Abrir mesa → inicia pedido vinculado à mesa
- Transferir itens entre mesas
- Dividir conta

DELIVERY:

- Lista de pedidos delivery (próprio + integrações)
- Card por pedido: cliente, endereço, itens, status, valor, motoboy
- Status de fluxo: recebido → em preparo → saiu para entrega → entregue
- Atribuir motoboy ao pedido
- Notificação WhatsApp (integração config)

=== OFFLINE FIRST (OBRIGATÓRIO) ===

- Service Worker intercepta chamadas API
- IndexedDB armazena: produtos, insumos, pedidos pendentes, formas de pagamento
- Sync automático ao reconectar (background sync)
- Indicador visual de status de conexão na sidebar
- Conflito de sync: última escrita vence (com log de auditoria)

```

***

## BLOCO 5 — PROMPTS DE REFINAMENTO (use após cada tela gerada)

Cole estes prompts individualmente conforme precisar corrigir ou detalhar:

```

=== REFINAMENTO 1: Cálculo CMV em tempo real ===
No formulário de produto, ao vincular insumos e definir
quantidade de consumo, calcule em tempo real:

- Custo total = Σ(quantidade_consumo × custo_insumo)
- Margem Bruta = ((Preço de Venda - Custo) / Preço de Venda) × 100
- Markup = ((Preço de Venda - Custo) / Custo) × 100
Exiba no painel direito do modal de produto.

=== REFINAMENTO 2: Baixa automática de estoque ===
Ao finalizar um pedido (status → finalizado), execute:
Para cada PEDIDO_ITEM:
Para cada PRODUTO_INSUMO do produto:
INSUMO.quantidade_estoque -= (PEDIDO_ITEM.quantidade × PRODUTO_INSUMO.quantidade_consumo)
Registrar MOVIMENTACAO_ESTOQUE tipo "venda_automatica"
Se INSUMO.quantidade_estoque < INSUMO.quantidade_minima → alertar gestor

=== REFINAMENTO 3: Multi-tenant isolation ===
Implemente Row Level Security (RLS) no PostgreSQL:
ALTER TABLE insumos ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON insumos
USING (tenant_id = current_setting('app.current_tenant')::uuid);
Faça isso para TODAS as tabelas com tenant_id.
No middleware Next.js, injete SET app.current_tenant = '{tenant_id}'
em toda query autenticada.

=== REFINAMENTO 4: Abertura de caixa ===
Fluxo obrigatório antes de qualquer venda:

1. Operador acessa PDV → verifica se há CAIXA_SESSAO aberta para o tenant
2. Se não há → exibe modal "Abrir Caixa" com campo "valor inicial"
3. Cria CAIXA_SESSAO + OPERACAO_CAIXA tipo "abertura"
4. Só libera módulos Balcão/Comanda/Mesa/Delivery após caixa aberto
5. Módulos sem caixa → exibem logo central (comportamento atual do Simpliza)

=== REFINAMENTO 5: Produto simples vs composto ===
Radio "Produto simples":
→ Ao salvar, cria INSUMO com mesmo nome e custo 0
→ Cria PRODUTO_INSUMO vinculando produto ao insumo com quantidade = 1
→ Insumo aparece na tela de Estoque para o operador definir custo

Radio "Produto composto":
→ Mostra painel "Insumos vinculados"
→ Operador busca e adiciona insumos com quantidade de consumo
→ Custo calculado automaticamente

=== REFINAMENTO 6: Integrações de marketplace ===
Crie a entidade CANAL_VENDA com adapter pattern:
interface CanalVendaAdapter {
fetchPedidos(): Promise<Pedido[]>
confirmarPedido(id: string): Promise<void>
recusarPedido(id: string, motivo: string): Promise<void>
atualizarStatus(id: string, status: string): Promise<void>
}
Implemente adapters para: iFood | aiqfome | GoomerGo | anotaAi | Keeta
Polling a cada 30s ou webhook conforme disponibilidade da API do canal.

=== REFINAMENTO 7: Impressão e KDS ===
Ao confirmar pedido, enviar para impressora via:
POST /api/impressoras/{id}/imprimir
body: { pedido_id, itens_filtrados_por_impressora }
Cada produto tem lista de impressoras vinculadas.
KDS (Kitchen Display System) → WebSocket push de novos pedidos.

=== REFINAMENTO 8: Formas de pagamento TEF ===
TEF (Transferência Eletrônica de Fundos):

- Integração via protocolo SITEF ou PINPAD local
- Fluxo: iniciar transação → aguardar aprovação → confirmar pedido
- Tipos: TEF Crédito | TEF Débito | TEF PIX
- Fallback: se TEF offline → registrar pendente para reconciliação

=== REFINAMENTO 9: Relatório CMV ===
CMV (Custo da Mercadoria Vendida):
Para período selecionado:
CMV = Σ(pedido_item.quantidade × produto_insumo.quantidade_consumo
× insumo.custo)
Por produto: CMV unitário e total
Margem bruta por produto
Exibir em DataTable + gráfico de barras
Alertar produtos com margem < threshold configurável

=== REFINAMENTO 10: Correntista / Fiado ===
Fluxo de venda com correntista:

1. No checkout, selecionar forma de pagamento "Correntista"
2. Buscar cliente (nome ou CPF)
3. Verificar: valor_pedido <= cliente.saldo_disponivel
4. Se aprovado → cliente.a_pagar += valor_pedido
cliente.saldo_disponivel -= valor_pedido
5. Registrar OPERACAO_CAIXA tipo "correntista_credito"
6. Para recebimento posterior → OPERACAO_CAIXA tipo "correntista_estorno"
```

***

## BLOCO 6 — PROMPT DE ABERTURA PARA O LOVABLE/BOLT

Este é o prompt único de entrada — **cole este primeiro**, antes de qualquer outro:

```

Estou construindo o AMARO Modus, um sistema SaaS completo de gestão
para food service (restaurantes, hamburguerias, pizzarias).

O

---

# <q>O</q> BLOCO 6 — PROMPT DE ABERTURA PARA O LOVABLE/BOLT

Este é o prompt único de entrada — cole este primeiro, antes de qualquer outro:
text
Estou construindo o AMARO Modus, um sistema SaaS completo de gestão
para food service (restaurantes, hamburguerias, pizzarias).

?

Continuando exatamente de onde parou — aqui está o **BLOCO 6 completo**:

***

## BLOCO 6 — PROMPT DE ABERTURA PARA O LOVABLE/BOLT

Cole este prompt **primeiro**, antes de qualquer outro bloco:

```
Estou construindo o AMARO Modus, um sistema SaaS completo de gestão
para food service (restaurantes, hamburguerias, pizzarias).

Este sistema foi projetado com base em engenharia reversa completa
de um sistema de referência do mercado brasileiro, com todos os
fluxos, entidades, regras de negócio e comportamentos de UI
documentados e validados.

=== O QUE VOCÊ VAI CONSTRUIR ===
Um sistema full-stack com duas partes:

1. DASHBOARD (/dashboard)
   Gestão administrativa: cardápio, estoque, financeiro,
   relatórios, configurações. Renderização server-side (Next.js SSR).

2. PDV (/pdv)
   Ponto de venda: balcão, comanda, mesa, delivery, caixa.
   SPA com suporte offline (service worker + IndexedDB).

=== STACK OBRIGATÓRIA ===
- Next.js 14+ com App Router e TypeScript
- Tailwind CSS + shadcn/ui (componentes prontos)
- PostgreSQL com Row Level Security (multi-tenant)
- Zustand para estado do PDV
- React Query para dados do Dashboard
- Prisma como ORM
- NextAuth.js para autenticação
- Vitest + Playwright para testes

=== REGRAS INVIOLÁVEIS (CONSTITUIÇÃO) ===
1. MULTI-TENANT: todo dado tem tenant_id — zero vazamento entre lojas
2. OFFLINE FIRST: PDV vende sem internet — sync ao reconectar
3. CAMADAS SEPARADAS: domínio | aplicação | infraestrutura | UI
4. TESTES OBRIGATÓRIOS: nenhuma feature sem teste vinculado ao caso de uso
5. AUDITORIA: toda operação financeira e de estoque tem log imutável
6. CAIXA ANTES DE TUDO: nenhuma venda sem sessão de caixa aberta

=== MÓDULOS (ordem de prioridade de build) ===
Sprint 1 — Fundação:
  [ ] Schema PostgreSQL completo com RLS
  [ ] Auth multi-tenant (login por loja)
  [ ] Layout Dashboard + Layout PDV
  [ ] CRUD de Categorias e Produtos

Sprint 2 — Estoque e Cardápio:
  [ ] CRUD de Insumos com DataTable
  [ ] Composição Produto ↔ Insumo
  [ ] Cálculo CMV em tempo real
  [ ] Movimentação de Estoque

Sprint 3 — PDV Core:
  [ ] Abertura/fechamento de caixa
  [ ] Módulo Balcão (venda simples)
  [ ] Formas de pagamento
  [ ] Impressão de pedido

Sprint 4 — Canais e Integrações:
  [ ] Comanda / Mesa / Delivery
  [ ] Integrações marketplace (iFood, aiqfome, GoomerGo)
  [ ] WhatsApp notificações
  [ ] KDS (Kitchen Display System)

Sprint 5 — Financeiro e Relatórios:
  [ ] Contas a pagar/receber
  [ ] 25 relatórios operacionais
  [ ] Relatório CMV
  [ ] Exportação Excel

Sprint 6 — Fiscal:
  [ ] Motor fiscal IBS/CBS (Reforma Tributária)
  [ ] NFC-e / SAT
  [ ] Relatório de tributação

=== PALETA DE CORES (baseada no sistema de referência) ===
Primary:    #00b894 (verde esmeralda — botões principais)
Secondary:  #2d3b4e (azul-cinza escuro — sidebar PDV)
Accent:     #74d7c4 (verde-água — destaques e links)
Danger:     #e17055 (vermelho — ações destrutivas)
Warning:    #fdcb6e (amarelo — alertas de estoque mínimo)
Background: #f5f6fa (cinza claro — fundo do dashboard)
Text:       #2d3436 (quase preto — texto principal)

=== COMPORTAMENTO ESPERADO DA UI ===
Dashboard:
- Sidebar fixa à esquerda com menus expansíveis (dropdowns)
- Área de conteúdo com breadcrumb (ex: "Estoque | Cadastro de insumos")
- DataTables com: busca inline, ordenação por coluna, checkbox seleção,
  exportar Excel, paginação, ações por linha (editar/duplicar/desativar/excluir)
- Modais para criar/editar (não navegar para nova página)
- Botão "novo item" sempre no canto superior direito (azul claro)
- Botão "exportar excel" sempre no canto superior esquerdo (verde)
- Versão do sistema no rodapé: "Versão 2.0.0"

PDV:
- Sidebar escura à esquerda, colapsável (toggle com seta)
- Área de conteúdo branca à direita
- Módulos carregam via AJAX/SPA sem recarregar a página
- Tela em branco com logo central quando não há caixa aberto
- Modais para caixa e configurações
- Indicador de conexão (online/offline) visível na sidebar

=== PRIMEIRO PASSO ===
Comece pelo Sprint 1:
1. Crie o schema Prisma completo com todas as entidades
2. Configure RLS no PostgreSQL
3. Implemente o layout base do Dashboard com sidebar e menus
4. Implemente o layout base do PDV com sidebar e área de conteúdo
5. Implemente Auth com seleção de tenant na tela de login

Ao terminar cada item, confirme o que foi feito e aguarde aprovação
antes de prosseguir. Siga estritamente a Constituição em cada decisão.
```


***

## RESUMO EXECUTIVO — COMO USAR OS 6 BLOCOS

| Ordem | Bloco | Onde colar | Tamanho estimado |
| :-- | :-- | :-- | :-- |
| 1º | BLOCO 6 | Primeira msg do projeto | ~60 linhas |
| 2º | BLOCO 1 | Segunda msg | ~40 linhas |
| 3º | BLOCO 2 | Terceira msg | ~80 linhas |
| 4º | BLOCO 3 | Quarta msg | ~120 linhas |
| 5º | BLOCO 4 | Quinta msg | ~150 linhas |
| 6º | BLOCO 5 | Conforme necessidade de refinamento | 10 prompts modulares |


***

## OBSERVAÇÕES CRÍTICAS PARA O LOVABLE/BOLT

**Antes de colar qualquer bloco:**

- No **Lovable**: crie projeto vazio, selecione "Next.js + Supabase", depois cole o BLOCO 6
- No **Bolt**: crie projeto "Next.js Full Stack", cole o BLOCO 6 como primeira instrução
- No **v0.dev**: use apenas para gerar componentes individuais (DataTable, Modal, etc.) e cole no projeto principal

**Durante o build:**

- Após cada sprint gerado, peça: `"Mostre o schema Prisma gerado para eu revisar antes de continuar"`
- Sempre que um módulo ficar pronto, peça: `"Rode os testes e mostre o resultado"`
- Para cada tela: `"Compare com a especificação e liste o que falta implementar"`

**O conhecimento completo da engenharia reversa está preservado nesses 6 blocos** — você carrega o DNA do Simpliza v2.0.0 + as melhorias do AMARO Modus para qualquer ferramenta de IA sem perder contexto arquitetural.

