# 📋 Plano de Verificação Frontend ↔ Backend

**Data**: 12 de abril de 2026  
**Projeto**: CRM Danielle Gás e Água  
**Responsável**: Rafael Amaro (Dono)

---

## 🎯 Objetivo

Verificar se **todas as páginas do frontend** estão se comunicando corretamente com o **backend API**, garantindo que:
- ✅ Autenticação JWT funciona
- ✅ Dados reais são carregados do banco
- ✅ CRUD de clientes, pedidos, estoque funciona
- ✅ Fila de atendimento opera corretamente
- ✅ Não há erros de tipagem ou compatibilidade

---

## 🧪 TESTES OBRIGATÓRIOS

### 1. Conexão Básica
- [ ] Health check responde: `GET http://localhost:3001/health`
- [ ] Frontend acessa backend: `http://localhost:5173`
- [ ] CORS configurado corretamente
- [ ] Sem erros no console do navegador

### 2. Autenticação (CRÍTICO)
- [ ] Login com telefone `+5544999999999` e senha `Do040487` funciona
- [ ] Token JWT salvo no localStorage
- [ ] Redirecionamento para `/dashboard` após login
- [ ] Acesso sem token redireciona para `/login`
- [ ] Refresh token funciona após expiração do access token
- [ ] Logout limpa tokens e redireciona

### 3. Dashboard (`/dashboard`)
- [ ] Cards de métricas carregam (pedidos hoje, entregas pendentes, etc.)
- [ ] Tabela de últimos pedidos mostra dados reais
- [ ] Botão de atualizar funciona
- [ ] Sem erros de JavaScript no console
- [ ] Loading state aparece durante carregamento

### 4. Fila de Atendimento (`/fila`)
- [ ] Lista de mensagens carrega do backend
- [ ] Botão "Assumir" funciona e atualiza status
- [ ] Tempo de fila exibido corretamente
- [ ] Chat abre ao clicar em mensagem
- [ ] Botão "Criar Pedido" abre modal

### 5. Pedidos Kanban (`/pedidos`)
- [ ] Colunas exibem pedidos por status
- [ ] Drag-and-drop muda status do pedido
- [ ] Busca por nome/número funciona
- [ ] Filtro por zona funciona
- [ ] Cards mostram informações completas

### 6. Entregas (`/entregas`)
- [ ] Lista de entregas pendentes carrega
- [ ] Botão "Confirmar Entrega" funciona
- [ ] Informações de cliente e endereço exibidas
- [ ] Botões "Ligar" e "Navegar" funcionam (se aplicável)

### 7. Estoque (`/estoque`)
- [ ] Aba "Estoque de Venda" carrega produtos
- [ ] Aba "Estoque de Casco" carrega recipientes
- [ ] Status "BAIXO" destacado corretamente
- [ ] Botão de registrar movimento funciona (se implementado)
- [ ] Quantidades atualizadas em tempo real

### 8. Clientes (`/clientes`)
- [ ] Lista de clientes carrega do backend
- [ ] Busca por nome/telefone/endereço funciona
- [ ] Botão "+ Novo Cliente" abre formulário (se implementado)
- [ ] Botões de editar e ver histórico funcionam

### 9. Configurações (`/configuracoes`)
- [ ] Página acessível apenas para perfil DO
- [ ] Informações do usuário exibidas
- [ ] Opção de logout funciona

---

## 🔍 TESTES DE API (Backend)

### Autenticação
```bash
# 1. Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"telefone":"+5544999999999","senha":"Do040487"}'

# Esperado: { usuario: {...}, accessToken: "...", refreshToken: "..." }

# 2. Refresh Token
curl -X POST http://localhost:3001/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refreshToken":"..."}'

# Esperado: { accessToken: "..." }

# 3. Me (usuário logado)
curl http://localhost:3001/api/auth/me \
  -H "Authorization: Bearer <accessToken>"

# Esperado: { id, nome, telefone, perfil_nome, nivel }
```

### Clientes
```bash
# Listar
curl http://localhost:3001/api/clientes \
  -H "Authorization: Bearer <token>"

# Criar
curl -X POST http://localhost:3001/api/clientes \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"nome":"Teste","telefone":"+5544999998888"}'

# Atualizar
curl -X PUT http://localhost:3001/api/clientes/1 \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"nome":"Teste Atualizado"}'
```

### Pedidos
```bash
# Listar
curl http://localhost:3001/api/pedidos \
  -H "Authorization: Bearer <token>"

# Criar
curl -X POST http://localhost:3001/api/pedidos \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{
    "cliente_id": 1,
    "items": [{"produto_id": 1, "quantidade": 2, "preco_unitario": 120}],
    "forma_pagamento": "PIX"
  }'

# Atualizar Status
curl -X PATCH http://localhost:3001/api/pedidos/1/status \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"status":"EM_SEPARACAO"}'
```

### Estoque
```bash
# Estoque de Venda
curl http://localhost:3001/api/estoque/venda \
  -H "Authorization: Bearer <token>"

# Estoque Baixo
curl http://localhost:3001/api/estoque/venda/low-stock \
  -H "Authorization: Bearer <token>"

# Estoque de Casco
curl http://localhost:3001/api/estoque/casco \
  -H "Authorization: Bearer <token>"
```

### Atendimento
```bash
# Fila
curl http://localhost:3001/api/atendimento/fila \
  -H "Authorization: Bearer <token>"

# Métricas
curl http://localhost:3001/api/atendimento/metrics \
  -H "Authorization: Bearer <token>"
```

---

## 🐛 ERROS COMUNS E SOLUÇÕES

| Erro | Causa | Solução |
|------|-------|---------|
| `401 Unauthorized` | Token expirado ou inválido | Verificar login, refresh token |
| `403 Forbidden` | Usuário sem permissão | Verificar perfil (DO, AT, SP, EN) |
| `500 Internal Server Error` | Erro no backend | Verificar logs do backend |
| `CORS Error` | Origem não permitida | Verificar `ALLOWED_ORIGINS` no `.env` |
| `Network Error` | Backend fora do ar | Verificar se backend está rodando |
| Dados não carregam | Banco vazio | Executar `schema.sql` |

---

## ✅ CHECKLIST FINAL

### Frontend
- [ ] Todas as páginas carregam sem erros
- [ ] Dados reais do backend são exibidos
- [ ] Loading states funcionam
- [ ] Error states exibem mensagens amigáveis
- [ ] Botões e interações funcionam
- [ ] Responsivo (mobile/tablet/desktop)

### Backend
- [ ] Todos os endpoints respondem corretamente
- [ ] Autenticação JWT funciona
- [ ] Rate limiting ativo
- [ ] Logs de segurança registrados
- [ ] Validação de input funciona
- [ ] Erros tratados corretamente

### Banco de Dados
- [ ] Schema aplicado corretamente
- [ ] Seed data carregado (usuário DO)
- [ ] Constraints e FK funcionando
- [ ] Views (`vw_resumo_estoque`, `vw_pedidos_dia`) funcionam

---

## 📊 MÉTRICAS DE SUCESSO

| Métrica | Meta | Como Medir |
|---------|------|------------|
| Tempo de resposta API | < 200ms | Postman/Insomnia |
| Login bem-sucedido | 100% | Teste manual |
| Carregamento de dados | < 2s | Network tab do DevTools |
| Zero erros no console | 0 erros | Browser DevTools |
| CORS configurado | Sem erros | Console do navegador |

---

## 🚀 PRÓXIMOS PASSOS (Pós-Verificação)

1. Implementar páginas restantes com dados reais
2. Adicionar WebSocket para atualizações em tempo real
3. Implementar integração com Evolution API (WhatsApp)
4. Adicionar notificações automáticas (N8N)
5. Configurar HTTPS para produção
6. Migrar tokens para httpOnly cookies

---

**Status**: 🔄 Em Verificação  
**Backend**: `http://localhost:3001` ✅  
**Frontend**: `http://localhost:5173` ✅  
**Database**: `localhost:5432` ✅
