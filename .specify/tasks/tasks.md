# 📋 SYNC QUEUE — Tarefas de Implementação

**Versão:** 1.0
**Data:** 10 de abril de 2026
**Status:** 🟡 Pendente de execução

---

## Dependências

```
FASE 1 (Fundação)
├── T01 → T02 → T03 → T04 → T05
                    ↓
FASE 2 (Core)      T06
├── T06 → T07 → T08 → T09 → T10
                    ↓
FASE 3 (Entregas)  T11
├── T11 → T12 → T13
                    ↓
FASE 4 (Polimento) T14
└── T14 → T15
```

**Paralelizáveis:** T01, T02, T03 podem rodar juntas. T07 e T08 podem rodar juntas.

---

## FASE 1 — Fundação (Dias 1-3)

### T01 — Configurar Backend Base
- **Depende de:** nada
- **Esforço:** 2h
- **Checklist:**
  - [ ] `mkdir backend && cd backend && npm init -y`
  - [ ] `npm i express pg redis dotenv cors bcrypt jsonwebtoken`
  - [ ] `npm i -D nodemon jest supertest`
  - [ ] Criar `src/index.js` com Express básico
  - [ ] Criar `src/config/database.js` com pool PostgreSQL
  - [ ] Criar `src/config/redis.js` com cliente Redis
  - [ ] Criar `.env.example` com todas as variáveis
  - [ ] Health check: `GET /health` → `{"status":"ok"}`
  - [ ] Test: `curl http://localhost:3000/health`

### T02 — Configurar Frontend Base
- **Depende de:** nada
- **Esforço:** 1h (ou gerar via Lovable.dev)
- **Checklist:**
  - [ ] Opção A: Gerar via Lovable.dev (prompt em `lovable-prompt.md`)
  - [ ] Opção B: `npm create vite@latest frontend -- --template react`
  - [ ] Instalar TailwindCSS
  - [ ] Instalar lucide-react
  - [ ] Instalar react-router-dom
  - [ ] Instalar zustand
  - [ ] Instalar axios
  - [ ] Configurar alias `@/` para `src/`
  - [ ] Test: `npm run dev` → página inicial renderiza

### T03 — Docker Compose Completo
- **Depende de:** nada
- **Esforço:** 1h
- **Checklist:**
  - [ ] Atualizar `docker-compose.yml` com todos os serviços
  - [ ] Adicionar serviço backend (build local)
  - [ ] Adicionar serviço frontend (build local)
  - [ ] Adicionar nginx.conf para proxy reverso
  - [ ] Test: `docker-compose up -d` → tudo sobe sem erro
  - [ ] Test: `docker-compose ps` → todos healthy

### T04 — Autenticação JWT
- **Depende de:** T01
- **Esforço:** 3h
- **Checklist:**
  - [ ] `POST /api/auth/login` (telefone + senha → token)
  - [ ] `POST /api/auth/refresh` (refresh token → novo access)
  - [ ] `GET /api/auth/me` (dados do usuário — requer auth)
  - [ ] Middleware `auth.js` valida JWT em rotas protegidas
  - [ ] Senhas com bcrypt (cost 12)
  - [ ] Test unitário: login com credenciais válidas/inválidas
  - [ ] Test: gerar token, usar em rota protegida, testar expiração

### T05 — Frontend: Login + Auth
- **Depende de:** T02, T04
- **Esforço:** 2h
- **Checklist:**
  - [ ] Tela de login (telefone + senha)
  - [ ] Armazenar JWT em httpOnly cookie ou Zustand
  - [ ] ProtectedRoute wrapper no React Router
  - [ ] Redirect para dashboard após login
  - [ ] Exibir perfil do usuário no sidebar
  - [ ] Test: login correto → dashboard, login errado → erro

---

## FASE 2 — Core: Pedidos + Estoque (Dias 4-8)

### T06 — API de Clientes
- **Depende de:** T01, T04
- **Esforço:** 2h
- **Checklist:**
  - [ ] `GET /api/clientes` (lista com busca por nome/telefone)
  - [ ] `POST /api/clientes` (criar com validação)
  - [ ] `GET /api/clientes/:id` (ficha + último pedido + frequência)
  - [ ] `PUT /api/clientes/:id` (editar)
  - [ ] Validação: telefone único, nome obrigatório
  - [ ] Test: CRUD completo com supertest

### T07 — API de Pedidos (CRUD + Regras)
- **Depende de:** T01, T04, T06
- **Esforço:** 4h
- **Checklist:**
  - [ ] `GET /api/pedidos` (lista com filtros: status, data, zona)
  - [ ] `POST /api/pedidos` (criar com itens — transação)
  - [ ] `GET /api/pedidos/:id` (detalhes + histórico)
  - [ ] `PUT /api/pedidos/:id/status` (mudar status + audit trail)
  - [ ] Gerar numero_pedido: `DAN-XXXXX` sequencial
  - [ ] Ao criar: salvar em pedido_historico
  - [ ] Transação: pedido + itens + historico (atomic)
  - [ ] Test: criar pedido → verifica no banco

### T08 — API de Estoque (Venda + Casco)
- **Depende de:** T01, T04
- **Esforço:** 3h
- **Checklist:**
  - [ ] `GET /api/estoque/venda` (produtos + quantidade + status)
  - [ ] `GET /api/estoque/casco` (tipos + vazio/cheio/cliente)
  - [ ] `POST /api/estoque/movimento` (registrar entrada/saída/perda)
  - [ ] `GET /api/estoque/alertas` (itens abaixo do mínimo)
  - [ ] **Regra RN03:** lógica de casco no `estoqueService.js`
  - [ ] Bloquear estoque negativo (RN04)
  - [ ] Test: baixa de estoque → quantidade atualizada
  - [ ] Test: tentar baixar sem estoque → erro 400

### T09 — Frontend: Dashboard
- **Depende de:** T02, T05, T07, T08
- **Esforço:** 3h
- **Checklist:**
  - [ ] 4 cards métricas: pedidos hoje, entregas pendentes, tempo médio, faturamento
  - [ ] Gráfico últimos 7 dias (recharts ou chart.js)
  - [ ] Lista últimos 5 pedidos com badges de status
  - [ ] Alertas de estoque baixo
  - [ ] Test visual: abrir no mobile e desktop

### T10 — Frontend: Kanban de Pedidos
- **Depende de:** T02, T05, T07
- **Esforço:** 4h
- **Checklist:**
  - [ ] 5 colunas: Novo | Separação | Saiu | Entregue | Problema
  - [ ] Drag and drop (@dnd-kit/core)
  - [ ] Cards com: nº, cliente, itens resumo, zona, tempo
  - [ ] Ao drop: `PUT /api/pedidos/:id/status`
  - [ ] Filtros: busca, zona, entregador, data
  - [ ] Modal detalhes ao clicar no card
  - [ ] Test: mover card → status muda no banco

---

## FASE 3 — Entregas + WhatsApp (Dias 9-12)

### T11 — API de Entregas
- **Depende de:** T01, T04, T07
- **Esforço:** 3h
- **Checklist:**
  - [ ] `GET /api/entregas/:entregador_id` (rota do dia)
  - [ ] `POST /api/entregas/:id/carregar` (confirmar carregamento)
  - [ ] `POST /api/entregas/:id/sair` (saiu para entrega)
  - [ ] `POST /api/entregas/:id/entregar` (confirmar + quem recebeu)
  - [ ] Ao mudar status: atualizar pedido.status também
  - [ ] Test: fluxo completo carregar→sair→entregar

### T12 — Integração Evolution API (WhatsApp)
- **Depende de:** T01
- **Esforço:** 3h
- **Checklist:**
  - [ ] Conectar Evolution API (variáveis de ambiente)
  - [ ] Webhook recebe mensagens → salva em `mensagens`
  - [ ] `POST /api/mensagens/:id/responder` → envia via Evolution
  - [ ] `GET /api/mensagens/fila` (mensagens pending ordenadas)
  - [ ] `POST /api/mensagens/:id/assumir` (lock atendente)
  - [ ] Test: enviar mensagem → aparece na fila

### T13 — Frontend: Fila de Atendimento
- **Depende de:** T02, T05, T12
- **Esforço:** 4h
- **Checklist:**
  - [ ] Lista de conversas com timer colorido
  - [ ] Alerta vermelho piscando > 5 min
  - [ ] Painel de chat ao clicar (bolhas de mensagem)
  - [ ] Respostas rápidas (templates pré-configurados)
  - [ ] Botão "Criar Pedido" abre modal
  - [ ] Botão "Assumir Próximo"
  - [ ] Notificação toast ao chegar mensagem nova
  - [ ] Test visual: simular 3 conversas com timers

---

## FASE 4 — Polimento (Dias 13-15)

### T14 — Frontend: Estoque + Entregas Mobile
- **Depende de:** T02, T08, T11
- **Esforço:** 3h
- **Checklist:**
  - [ ] Tela de estoque com abas (Venda / Casco)
  - [ ] Cards grandes para casco (mobile-friendly)
  - [ ] Modal registrar movimento
  - [ ] Tela de entregas mobile (lista vertical do entregador)
  - [ ] Botões grandes: Ligar, Navegar, Confirmar
  - [ ] Test: abrir no celular real, validar usabilidade

### T15 — Notificações Automáticas (N8N)
- **Depende de:** T07, T11, T12
- **Esforço:** 2h
- **Checklist:**
  - [ ] Configurar N8N no docker-compose
  - [ ] Workflow 1: pedido criado → notifica cliente
  - [ ] Workflow 2: saiu p/ entrega → notifica cliente
  - [ ] Workflow 3: entregue → notifica cliente
  - [ ] Workflow 4: mensagem > 3 min → alerta atendente
  - [ ] Salvar registro em `notificacoes` table
  - [ ] Test: criar pedido → receber WhatsApp

---

## Resumo de Esforço

| Fase | Tarefas | Horas Estimadas | Dias |
|------|---------|----------------|------|
| 1 — Fundação | T01-T05 | 9h | 3 |
| 2 — Core | T06-T10 | 16h | 5 |
| 3 — Entregas+ZAP | T11-T13 | 10h | 4 |
| 4 — Polimento | T14-T15 | 5h | 3 |
| **TOTAL** | **15 tarefas** | **40h** | **~15 dias** |

---

## Ordem de Execução Recomendada

```
Dia 1:  T01 + T02 + T03 (paralelo)
Dia 2:  T04 + T05
Dia 3:  T06
Dia 4:  T07
Dia 5:  T08
Dia 6:  T09 + T10 (paralelo)
Dia 7:  T10 (continuação)
Dia 8:  T11
Dia 9:  T12
Dia 10: T13
Dia 11: T13 (continuação)
Dia 12: T14
Dia 13: T15
Dia 14: Testes completos
Dia 15: Deploy no VPS
```

---

> *"Uma tarefa de cada vez. Sem pular etapas. Testar antes de avançar."*
