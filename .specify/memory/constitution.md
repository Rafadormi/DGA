# 🏛️ CONSTITUIÇÃO DO PROJETO — CRM Danielle Gás e Água

**Versão:** 1.0
**Data:** 10 de abril de 2026
**Guardião:** MODUS (Senior Dev AI)

---

## 1. Princípios Imutáveis

### 1.1 Foco Absoluto
- O sistema serve para **gerenciar pedidos, comandas e OS** de uma distribuidora de gás e água.
- **NÃO haverá módulo fiscal** — nenhuma linha de código relacionada a SPED, NFC-e, SAT, IBS, CBS ou reforma tributária.
- **NÃO haverá integração direta com maquininha** — pagamento é registrado manualmente (PIX, dinheiro, maquininha).

### 1.2 Cliente Primeiro
- Tempo de resposta ao cliente deve ser **menos de 5 minutos**.
- Toda interação do cliente gera notificação automática de confirmação.
- Cliente nunca fica no limbo — sempre recebe status do pedido.

### 1.3 Simplicidade Operacional
- A equipe **não é técnica**. Interfaces devem ser intuitivas, com no máximo 3 cliques para ações comuns.
- Mobile-first: atendentes e entregadores usam no celular.
- Zero ambiguidade: cada botão faz exatamente o que diz.

---

## 2. Arquitetura Obrigatória

### 2.1 Stack
| Camada | Tecnologia |
|--------|-----------|
| Banco | PostgreSQL 15 (fonte da verdade) |
| Cache/Fila | Redis 7 |
| Backend | Node.js (Express ou Fastify) |
| Frontend | React + Vite + TailwindCSS |
| WhatsApp | Evolution API (self-hosted) |
| Automação | N8N |
| Deploy | Docker no VPS Ubuntu |

### 2.2 Infraestrutura
- **VPS:** 4 vCore, 6GB RAM, 100GB SSD, Ubuntu + ICP Panel
- **Tudo roda em Docker** — containers isolados, sem dependência direta no host
- **SSL em todos os domínios** (incluído no plano)
- **Anti-DDoS** ativo

### 2.3 Banco de Dados
- **PostgreSQL é a fonte da verdade.** Nenhum dado de negócio existe só no frontend.
- **Dois estoques separados:**
  - `estoque_venda` — produtos prontos para entrega (gás cheio, água galão, acessórios)
  - `estoque_casco` — recipientes vazios (P13, P5, P45, Galão 20L)
- **Todo evento é registrado:** status de pedido, movimentação de estoque, entrega — tudo tem audit trail.

---

## 3. Regras de Negócio Inegociáveis

### 3.1 Pedidos
- Todo pedido tem **número único**: DAN-00001, DAN-00002...
- Kanban de status obrigatório: `novo` → `em_separacao` → `saiu_entrega` → `entregue`
- Status `problema` é separado — ausente, endereço errado, etc.
- **Pedido sempre vincula cliente.** Não existe pedido anônimo.

### 3.2 Controle de Casco
- Ao vender botijão cheio (GLP001-CH, GLP002-CH, GLP003-CH): perguntar se cliente devolve casco.
  - **Sim:** baixa 1 cheio do estoque_venda + entra 1 vazio no estoque_casco
  - **Não:** baixa 1 cheio + baixa 1 vazio do estoque_casco (cliente ficou com ele)
- Galão de água (AGU001-CH): mesma lógica com galão vazio (AGU001-GV).

### 3.3 Estoque
- **Nunca permitir estoque negativo.** Se tentar baixar sem estoque, bloquear com alerta.
- **Alertas de mínimo** visíveis no dashboard.
- Movimentação de estoque registrada com tipo (entrada, saída, perda, empréstimo) e usuário responsável.

### 3.4 Perfis de Acesso
| Perfil | Sigla | Acesso |
|--------|-------|--------|
| Dono | DO | Total — dashboard, KPIs, configurações |
| Atendente | AT | Fila WhatsApp, pedidos, clientes (leitura estoque) |
| Separador | SP | Estoque, separação de pedidos (sem dados de clientes) |
| Entregador | EN | Só rota do dia + confirmações (sem estoque/financeiro) |

### 3.5 Pagamentos
- **PIX:** gerar QR Code + copia e cola → enviar no WhatsApp do cliente
- **Dinheiro:** registrar manualmente no sistema
- **Maquininha:** entregador leva, registro manual pós-entrega
- **Sem integração com gateway de pagamento** — complexidade desnecessária

---

## 4. Qualidade de Código

### 4.1 Padrões
- ESLint + Prettier configurados
- Commits seguem [Conventional Commits](https://www.conventionalcommits.org/)
- Nomes de variáveis/funções em **português** (domínio do negócio)
- Código em **inglês** apenas para convenções técnicas (controllers, models, routes)

### 4.2 Testes
- Nenhum código entra sem teste unitário mínimo para funções críticas (cálculos, regras de estoque)
- Testes de integração para rotas de pedido e pagamento

### 4.3 Proibições
- **Proibido "vibe coding":** toda feature referencia uma tarefa ou spec
- **Proibido hardcoded:** credenciais, chaves, URLs sempre em `.env`
- **Proibido dado de cliente sem consentimento:** seguir LGPD

---

## 5. UX e Design

### 5.1 Identidade Visual
- Cor primária: **azul escuro (#1e3a5f)**
- Cores de status:
  - ✅ Sucesso/Entregue: verde (#22c55e)
  - ⚠️ Alerta/Em separação: amarelo (#eab308)
  - 🔴 Erro/Problema: vermelho (#ef4444)
  - ℹ️ Info/Saiu entrega: azul (#3b82f6)

### 5.2 Tipografia
- Fonte: **Inter** (Google Fonts)
- Tamanhos: 11px labels, 13px corpo, 18px títulos, 22px métricas

### 5.3 Componentes
- Sempre reutilizáveis: Button, Badge, Card, Modal, DataTable
- Ícones: **Lucide React**
- Animações: suaves, apenas para feedback de ação (toast, confirm)

---

## 6. Catálogo de Produtos

Todos os 24 produtos estão em `database/schema.sql`. Nenhum produto é criado ou removido sem passar por catálogo de configurações.

**3 Categorias:**
1. **Gás GLP** (7 itens — Liquigás, com cheio/vazio separado)
2. **Águas e Bebidas** (10 itens — Safira, Cristal, Fontana Oro)
3. **Acessórios e Equipamentos** (7 itens — reguladores, mangueiras, suportes)

---

## 7. Violações

Qualquer violação a esta Constituição deve ser:
1. Justificada em comentário de código ou RFC
2. Aprovada pelo guardião (MODUS)
3. Ter prazo definido para correção

---

> *"Cliente primeiro. Simplicidade sempre. Complexidade só quando agrega valor real."*
