# Backend — CRM Danielle Gás e Água

API RESTful para o sistema CRM da distribuidora Danielle Gás e Água.

## 🔒 Segurança

Este backend segue o padrão de segurança **Amaromodus**:

- ✅ **Helmet.js**: Headers de segurança (CSP, HSTS, X-Frame-Options, etc.)
- ✅ **Rate Limiting**: 100 req/min por IP + 5 tentativas de login/15min
- ✅ **CORS Restrito**: Apenas origens autorizadas
- ✅ **JWT Autenticação**: Access token (15min) + Refresh token (7 dias)
- ✅ **bcrypt**: Hash de senhas com custo 12
- ✅ **Logs de Auditoria**: Todas as tentativas de login registradas
- ✅ **.env Protegido**: Nunca commitado no Git

Para detalhes, veja `SECURITY_REPORT.md` na raiz do projeto.

## 🚀 Como Executar

### Pré-requisitos
- Node.js >= 18
- PostgreSQL 15 (Docker ou local)
- Redis 7 (Docker ou local)

### Instalação

```bash
# Instalar dependências
npm install

# Copiar arquivo de configuração
cp .env.example .env

# Editar .env com suas credenciais
# ⚠️ NUNCA commite o arquivo .env!
```

### Executar em Desenvolvimento

```bash
# Com nodemon (auto-reload)
npm run dev

# Ou diretamente
npm start
```

O servidor será iniciado em `http://localhost:3000`.

## 📋 Endpoints da API

### Autenticação
- `POST /api/auth/login` - Login (telefone + senha)
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Dados do usuário logado

### Clientes
- `GET /api/clientes` - Listar clientes
- `GET /api/clientes/:id` - Buscar cliente
- `GET /api/clientes/phone/:phone` - Buscar por telefone
- `POST /api/clientes` - Criar cliente
- `PUT /api/clientes/:id` - Atualizar cliente
- `DELETE /api/clientes/:id` - Remover cliente

### Pedidos
- `GET /api/pedidos` - Listar pedidos
- `GET /api/pedidos/:id` - Buscar pedido
- `GET /api/pedidos/today` - Pedidos de hoje
- `GET /api/pedidos/today/revenue` - Faturamento de hoje
- `POST /api/pedidos` - Criar pedido
- `PATCH /api/pedidos/:id/status` - Atualizar status

### Estoque
- `GET /api/estoque/venda` - Estoque de venda
- `GET /api/estoque/venda/low-stock` - Estoque baixo
- `GET /api/estoque/casco` - Estoque de casco
- `GET /api/estoque/resumo` - Resumo geral
- `PUT /api/estoque/venda/:produto_id` - Atualizar estoque venda
- `PUT /api/estoque/casco/:tipo_casco/:localizacao` - Atualizar estoque casco

### Atendimento
- `GET /api/atendimento/fila` - Fila de atendimento
- `GET /api/atendimento/waiting` - Mensagens aguardando
- `GET /api/atendimento/metrics` - Métricas
- `POST /api/atendimento/:messageId/assume` - Assumir mensagem
- `POST /api/atendimento/:messageId/finish` - Finalizar mensagem

## 👤 Usuário Inicial (Dono)

```
Telefone: +5544999999999
Senha: Do040487
Perfil: DO (Dono/Administrador)
```

**Nota**: Apenas o usuário DO é criado inicialmente. Usuários adicionais devem ser criados pelo Dono.

## 🗂️ Estrutura de Pastas

```
backend/
├── src/
│   ├── config/          # Configurações (DB, Redis)
│   ├── controllers/     # Controladores da API
│   ├── middlewares/     # Middlewares (auth, validators)
│   ├── models/          # Models de banco de dados
│   ├── routes/          # Rotas Express
│   └── index.js         # Entry point
├── .env.example         # Variáveis de exemplo (NUNCA .env)
├── .gitignore           # Git ignore
└── package.json
```

## 🔐 Padrões de Código

- **Português**: Domínio (clientes, pedidos, estoque)
- **Inglês**: Técnico (models, controllers, routes)
- **Segurança**: Nunca logar senhas, tokens ou dados sensíveis
- **Erros**: Mensagens genéricas para o cliente, detalhes no log

## 📝 Scripts Disponíveis

```bash
npm run dev       # Desenvolvimento com auto-reload
npm start         # Produção
npm test          # Testes (a implementar)
```

## ⚠️ Notas de Segurança

1. **`.env` nunca deve ser commitado**
2. **Rotacionar JWT_SECRET a cada 90 dias**
3. **Usar HTTPS em produção**
4. **Migrar tokens de localStorage para httpOnly cookies em produção**

Para detalhes, consulte o `SECURITY_REPORT.md`.

---

**Projeto**: CRM Danielle Gás e Água  
**Responsável**: Rafael Amaro (Dono)  
**Data**: Abril 2026
