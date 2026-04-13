# 🏗️ ARQUITETURA TÉCNICA — CRM Danielle Gás e Água

**Versão:** 1.0
**Data:** 10 de abril de 2026
**Autor:** MODUS (Senior Dev AI)

---

## 1. Visão Geral

```
┌─────────────────────────────────────────────────────────┐
│                    VPS Ubuntu (ICP Panel)                │
│                                                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │
│  │   Frontend  │  │   Backend   │  │  Evolution API  │  │
│  │  React+Vite │  │  Node.js    │  │   (WhatsApp)    │  │
│  │   :80/:443  │  │   :3000     │  │     :8080       │  │
│  └──────┬──────┘  └──────┬──────┘  └────────┬────────┘  │
│         │                │                   │           │
│         │         ┌──────┴──────┐            │           │
│         │         │    N8N     │←───────────┘           │
│         │         │  (automações)│                       │
│         │         └────────────┘                        │
│         │                │                              │
│  ┌──────┴────────────────┴──────────────────────────┐   │
│  │              Nginx (Proxy Reverso + SSL)          │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌─────────────┐  ┌─────────────┐                       │
│  │ PostgreSQL  │  │    Redis    │                       │
│  │   :5432     │  │   :6379     │                       │
│  └─────────────┘  └─────────────┘                       │
└─────────────────────────────────────────────────────────┘
```

---

## 2. Tech Stack Detalhada

| Camada | Tecnologia | Versão | Por quê |
|--------|-----------|--------|---------|
| **Frontend** | React + Vite + TailwindCSS | 18+ | Leve, rápido, mobile-first |
| **Backend** | Node.js + Express | 20 LTS | Simples, vasto ecossistema |
| **Banco** | PostgreSQL | 15 | Relacional, robusto, suporta JSON |
| **Cache/Fila** | Redis | 7 | Filas de mensagens, cache de sessão |
| **WhatsApp** | Evolution API | latest | Open-source, self-hosted, sem custo |
| **Automação** | N8N | latest | Workflows visuais, integrações |
| **Proxy** | Nginx | latest | SSL, load balancing, cache |
| **Deploy** | Docker + Docker Compose | latest | Isolamento, reprodução fácil |

---

## 3. Estrutura de Pastas

```
danielle-crm/
├── .specify/
│   ├── memory/
│   │   └── constitution.md          ← Constituição do projeto
│   └── specs/
│       └── functional-spec.md       ← Especificação funcional
│
├── database/
│   ├── schema.sql                   ← DDL completo + seed
│   └── migrations/                  ← Migrações futuras
│
├── backend/
│   ├── src/
│   │   ├── index.js                 ← Entry point
│   │   ├── config/
│   │   │   ├── database.js          ← Pool PostgreSQL
│   │   │   ├── redis.js             ← Cliente Redis
│   │   │   └── env.js               ← Validação de .env
│   │   ├── controllers/
│   │   │   ├── clientesController.js
│   │   │   ├── produtosController.js
│   │   │   ├── pedidosController.js
│   │   │   ├── estoqueController.js
│   │   │   ├── entregasController.js
│   │   │   └── authController.js
│   │   ├── routes/
│   │   │   ├── index.js
│   │   │   ├── clientes.routes.js
│   │   │   ├── produtos.routes.js
│   │   │   ├── pedidos.routes.js
│   │   │   ├── estoque.routes.js
│   │   │   ├── entregas.routes.js
│   │   │   └── auth.routes.js
│   │   ├── models/
│   │   │   ├── Cliente.js
│   │   │   ├── Produto.js
│   │   │   ├── Pedido.js
│   │   │   ├── Estoque.js
│   │   │   └── Usuario.js
│   │   ├── services/
│   │   │   ├── evolutionService.js  ← WhatsApp
│   │   │   ├── notificacaoService.js
│   │   │   ├── estoqueService.js    ← Regras de casco
│   │   │   └── pixService.js        ← Gera QR Code
│   │   ├── middlewares/
│   │   │   ├── auth.js              ← JWT verify
│   │   │   ├── validator.js
│   │   │   └── errorHandler.js
│   │   └── utils/
│   │       ├── gerarNumeroPedido.js
│   │       └── formatPhone.js
│   ├── tests/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── components/
│   │   │   ├── Button.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── DataTable.jsx
│   │   │   ├── Toast.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── FilaAtendimento.jsx
│   │   │   ├── KanbanPedidos.jsx
│   │   │   ├── Estoque.jsx
│   │   │   ├── Entregas.jsx
│   │   │   ├── Clientes.jsx
│   │   │   └── Configuroes.jsx
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   └── usePedidos.js
│   │   ├── services/
│   │   │   ├── api.js               ← Axios instance
│   │   │   ├── clientes.js
│   │   │   ├── pedidos.js
│   │   │   └── estoque.js
│   │   ├── store/
│   │   │   └── authStore.js         ← Zustand
│   │   └── utils/
│   │       └── format.js
│   ├── public/
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── Dockerfile
│
├── docker/
│   ├── docker-compose.yml
│   ├── nginx.conf
│   └── evolution-config.yml
│
├── n8n/
│   └── workflows/
│       └── notificacoes.json        ← Workflow exportado
│
├── lovable-prompt.md                ← Prompt para gerar frontend
├── README.md
└── .gitignore
```

---

## 4. Modelo de Dados

### 4.1 Diagrama Entidade-Relacionamento

```
clientes 1───< pedidos >───< pedido_itens >─── produtos
                │                                  │
                │                                  │
                ↓                                  ↓
            entregas                          estoque_venda
                │
                ↓
            usuarios (entregador)


estoque_casco (independente — controle de recipientes)


usuarios ────< mensagens >─── clientes
                │
                ↓
         notificacoes
```

### 4.2 Tabelas (resumo)

| Tabela | Colunas Principais |
|--------|-------------------|
| `clientes` | id, nome, telefone, endereco, bairro, zona, tipo_cliente |
| `categorias` | id, nome, descricao |
| `produtos` | id, nome, categoria_id, preco_venda, codigo_produto, tipo |
| `estoque_venda` | id, produto_id, quantidade, minimo |
| `estoque_casco` | id, tipo_casco, qtd_vazio, qtd_cheio, qtd_cliente, minimo |
| `pedidos` | id, cliente_id, numero_pedido, status, valor_total, forma_pagamento |
| `pedido_itens` | id, pedido_id, produto_id, quantidade, preco_unitario |
| `usuarios` | id, nome, perfil (DO/AT/SP/EN), telefone |
| `entregas` | id, pedido_id, entregador_id, status, endereco, confirmacao |
| `mensagens` | id, cliente_id, canal, direcao, conteudo, atendente_id |
| `notificacoes` | id, cliente_id, tipo, conteudo, status_envio |
| `pedido_historico` | id, pedido_id, status_antigo, status_novo, usuario_id |

---

## 5. API Endpoints

### 5.1 Autenticação
```
POST   /api/auth/login           ← Login (telefone + senha)
POST   /api/auth/refresh         ← Refresh token
GET    /api/auth/me              ← Dados do usuário logado
```

### 5.2 Clientes
```
GET    /api/clientes             ← Lista (com busca)
POST   /api/clientes             ← Criar
GET    /api/clientes/:id         ← Ficha completa + histórico
PUT    /api/clientes/:id         ← Editar
```

### 5.3 Produtos
```
GET    /api/produtos             ← Catálogo completo (com estoque)
GET    /api/produtos/categoria/:id
PUT    /api/produtos/:id         ← Editar preço
```

### 5.4 Pedidos
```
GET    /api/pedidos              ← Lista (filtros: status, data, zona)
POST   /api/pedidos              ← Criar pedido completo
GET    /api/pedidos/:id          ← Detalhes + histórico
PUT    /api/pedidos/:id/status   ← Mudar status (kanban)
GET    /api/pedidos/hoje         ← Pedidos do dia (dashboard)
```

### 5.5 Estoque
```
GET    /api/estoque/venda        ← Estoque de venda
GET    /api/estoque/casco        ← Estoque de casco
POST   /api/estoque/movimento    ← Registrar entrada/saída/perda
GET    /api/estoque/alertas      ← Itens abaixo do mínimo
```

### 5.6 Entregas
```
GET    /api/entregas/:entregador_id  ← Rotas do entregador
POST   /api/entregas/:id/carregar    ← Confirmar carregamento
POST   /api/entregas/:id/sair        ← Saiu para entrega
POST   /api/entregas/:id/entregar    ← Confirmar entrega
```

### 5.7 Mensagens (WhatsApp)
```
GET    /api/mensagens/fila       ← Fila de atendimento (com timers)
POST   /api/mensagens/:id/responder ← Atendente responde
POST   /api/mensagens/:id/assumir   ← Lock de conversa
GET    /api/mensagens/:cliente_id   ← Histórico com cliente
```

---

## 6. Fluxo de Dados — Pedido Completo

```
1. Cliente manda WhatsApp
        ↓
2. Evolution API recebe → salva em mensagens (status=pending)
        ↓
3. N8N detecta nova mensagem → notifica painel atendente
        ↓
4. Atendente assume conversa → mensagens.status = assigned
        ↓
5. Atendente cria pedido via frontend → POST /api/pedidos
        ↓
6. Backend:
   a. Salva pedido (status=novo)
   b. Salva pedido_itens
   c. Salva pedido_historico (criação)
   d. Se PIX: gera QR Code via pixService
   e. Dispara notificação via N8N webhook
        ↓
7. WhatsApp do cliente recebe: "Pedido DAN-00042 confirmado!"
        ↓
8. Separador vê no kanban → move para "Em Separação"
        ↓
9. Backend ao mudar status:
   a. Atualiza pedidos.status
   b. Baixa estoque_venda (cada item)
   c. Aplica regra de casco (RN03)
   d. Salva pedido_historico
        ↓
10. Dono atribui entregador → POST /api/entregas
        ↓
11. Entregador recebe no celular → lista do dia
        ↓
12. Entregador confirma carregamento → sai_entrega
        ↓
13. N8N → WhatsApp cliente: "Saiu para entrega!"
        ↓
14. Entregador confirma entrega → status=entregue
        ↓
15. N8N → WhatsApp cliente: "Entregue! Obrigado!"
```

---

## 7. Segurança

| Medida | Implementação |
|--------|--------------|
| Senhas | bcrypt (cost 12) |
| JWT | Access token (15min) + Refresh token (7 dias) |
| HTTPS | SSL via Nginx (Let's Encrypt) |
| CORS | Somente domínio do frontend |
| Rate Limiting | Express-rate-limit nas rotas de login |
| Validação | Joi/Zod em todos os inputs |
| LGPD | Dados mínimos, política de privacidade no site |

---

## 8. Deploy

### 8.1 Docker Compose (VPS)
```yaml
services:
  postgres    → :5432  (interno)
  redis       → :6379  (interno)
  backend     → :3000  (via Nginx)
  frontend    → :80    (via Nginx)
  evolution   → :8080  (via Nginx)
  n8n         → :5678  (interno)
  nginx       → :80/:443 (proxy + SSL)
```

### 8.2 Domínios
| Domínio | Aponta para |
|---------|------------|
| `crm.dannellegas.com.br` | Frontend (:80) |
| `api.dannellegas.com.br` | Backend (:3000) |
| `whatsapp.dannellegas.com.br` | Evolution API (:8080) |

---

## 9. Decisões Arquiteturais

| Decisão | Motivo |
|---------|--------|
| PostgreSQL em vez de MongoDB | Dados relacionais, integridade, transações |
| Redis para filas | Performance, Evolution API já depende |
| Express em vez de Fastify | Mais tutorials, mais fácil encontrar ajuda |
| React em vez de Vue | Ecossistema maior, Lovable exporta React |
| Tailwind em vez de Bootstrap | Customização fácil, arquivo menor |
| Evolution API em vez de Z-API | Open-source, sem custo mensal, self-hosted |
| N8N em vez de cron jobs | Workflows visuais, fácil de ajustar |

---

> *"Arquitetura é sobre fazer escolhas que escalam com o negócio, não com o ego."*
