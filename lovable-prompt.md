# Prompt para Lovable.dev — CRM Danielle Gás e Água

---

Copie **tudo abaixo** e cole no [Lovable.dev](https://lovable.dev):

---

Crie um painel CRM completo para uma distribuidora de gás e água chamada "Danielle Gás e Água". O sistema será usado por 7 usuários no dia a dia para gerenciar pedidos, entregas e atendimento via WhatsApp.

## 🎯 Contexto do Negócio

- Empresa: Danielle Gás e Água (distribuidora em Umuarama - PR)
- 1.450+ clientes cadastrados
- 4 entregadores, 1 atendente, 1 separador, 1 dona (visão total)
- Atendimento principal via WhatsApp (filas de mensagens)
- Meta: responder cliente em menos de 5 minutos
- Dois estoques separados: (1) produtos prontos para venda e (2) cascos/galões vazios

## 🎨 Design

- Mobile-first (a maioria usa no celular)
- Limpo, moderno, fácil de usar (equipe não é técnica)
- Cores: azul escuro (#1e3a5f) como primário, branco, cinza claro
- Ícones simples e claros
- Fonte: Inter ou similar
- TailwindCSS

## 📱 Páginas e Funcionalidades

### 1. LOGIN

- Campo telefone + senha
- Logo "Danielle Gás e Água"
- Link "Esqueci minha senha"

### 2. DASHBOARD (visão do Dono - DO)

No topo, 4 cards grandes com métricas:

- Pedidos hoje (número grande)
- Entregas pendentes
- Tempo médio de resposta
- Faturamento do dia

Abaixo:

- Gráfico de barras: pedidos nos últimos 7 dias
- Lista: últimos 5 pedidos com status (badge colorido)
- Alerta de estoque baixo (se houver)

Sidebar com navegação:

- Dashboard
- Fila de Atendimento
- Pedidos
- Entregas
- Estoque
- Clientes
- Configurações

### 3. FILA DE ATENDIMENTO (tela do Atendente - AT)

Esta é a tela MAIS IMPORTANTE — onde o atendente trabalha.

**Topo:**

- Título "Fila de Atendimento"
- Badge vermelho piscando se tem mensagem aguardando >3 min
- Botão "Assumir Próximo"

**Lista de conversas (cards):**
Cada card mostra:

- Nome do cliente
- Última mensagem (preview, max 1 linha)
- Tempo na fila: "há 2 min" (verde), "há 4 min" (amarelo), "há 6 min" (vermelho piscando)
- Canal: ícone WhatsApp / Instagram / Facebook
- Botão "Assumir" (trava a conversa para aquele atendente)

**Ao clicar em um card → abre painel de conversa:**

- Chat estilo WhatsApp (bolhas de mensagem)
- Mensagens do cliente à esquerda (cinza)
- Mensagens do atendente à direita (azul)
- Input de texto com botão enviar
- Botões de "Respostas Rápidas" acima do input:
  - "Olá! Como posso ajudar?"
  - "Catálogo de Produtos"
  - "Confirmar Pedido"
  - "Status da Entrega"
- Botão grande verde: "Criar Pedido" (abre modal)

### 4. MODAL: CRIAR PEDIDO

Ao clicar "Criar Pedido" na fila:

**Passo 1 — Identificar Cliente:**

- Campo busca por telefone ou nome
- Se não encontrar: botão "Novo Cliente" → abre form rápido (nome, telefone, endereço, bairro, zona)

**Passo 2 — Adicionar Produtos:**

- Lista pesquisável de produtos com preços (TABELA REAL):

  **GÁS GLP:**

  ```
  GLP001-CH  Botijão P13 — CASCO CHEIO ......... R$ 120,00  [+][-]
  GLP001-CV  Botijão P13 — CASCO VAZIO ......... R$ 77,50   [+][-]
  GLP002-CH  Botijão P5 — CASCO CHEIO .......... R$ 70,00   [+][-]
  GLP002-CV  Botijão P5 — CASCO VAZIO .......... R$ 50,00   [+][-]
  GLP003-CH  Botijão P45 — CASCO CHEIO ......... R$ 470,00  [+][-]
  GLP003-CV  Botijão P45 — CASCO VAZIO ......... R$ 215,00  [+][-]
  GLP004     Kit instalação gás ................ Sob consulta [+][-]
  ```

  **ÁGUAS E BEBIDAS:**

  ```
  AGU001-CH  Galão 20L — CHEIO (sem gás) ...... R$ 20,00   [+][-]
  AGU001-GV  Galão 20L — VAZIO ................. R$ 25,00   [+][-]
  AGU002     Garrafão 5L ....................... R$ 10,00   [+][-]
  AGU003-2L  Garrafa PET 2L (com/sem gás) ...... R$ 5,50    [+][-]
  AGU003-1L  Garrafa PET 1L (com/sem gás) ...... R$ 4,00    [+][-]
  AGU003-500 Garrafa PET 500ml (com/sem gás) ... R$ 2,75    [+][-]
  AGU004-200 Copo selado 200ml (cx) ............ R$ 10,00   [+][-]
  AGU004-300 Copo selado 300ml (cx) ............ R$ 12,50   [+][-]
  AGU005-500 Água de coco 500ml ................ R$ 6,50    [+][-]
  AGU005-1L  Água de coco 1L ................... R$ 10,00   [+][-]
  ```

  **ACESSÓRIOS:**

  ```
  ACE001  Regulador de pressão (registro) ...... R$ 25,00   [+][-]
  ACE002  Mangueira para gás ................... R$ 32,50   [+][-]
  ACE003  Abraçadeiras metálicas ............... R$ 10,00   [+][-]
  ACE004  Agulhinha de limpeza ................. R$ 5,50    [+][-]
  ACE005  Bebedouro elétrico 20L ............... R$ 250,00  [+][-]
  ACE006-P Suporte galão — PLÁSTICO ............ R$ 22,50   [+][-]
  ACE006-M Suporte galão — MADEIRA ............. R$ 37,50   [+][-]
  ```

- **IMPORTANTE — Controle de Casco:**
  Quando o pedido envolve botijão cheio (GLP001-CH, GLP002-CH, GLP003-CH), mostrar checkbox:
  - ☑️ "Cliente vai devolver casco vazio?" → Se SIM: registra entrada de casco vazio no estoque. Se NÃO: registra saída de casco (cliente ficou com ele).
  Quando envolve galão de água cheio (AGU001-CH), mesma lógica com galão vazio (AGU001-GV).
- Campo observações (textarea)
- Campo zona de entrega (select: Zona 1, Zona 2, Zona 3, Centro, Industrial, etc.)
- Valor do frete (auto-calculado ou manual)

**Passo 3 — Resumo e Confirmação:**

- Resumo do pedido com total
- Forma de pagamento: radio buttons
  - 🔵 PIX (enviar QR Code)
  - 💵 Dinheiro
  - 💳 Maquininha (entregador leva)
- Botão grande verde: "Confirmar Pedido"

### 5. KANBAN DE PEDIDOS (tela principal de pedidos)

Colunas horizontais (drag and drop):

- **NOVO** (cinza) — pedidos recém criados
- **EM SEPARAÇÃO** (azul) — separador está preparando
- **SAIU PARA ENTREGA** (amarelo) — entregador está a caminho
- **ENTREGUE** (verde) — concluído
- **PROBLEMA** (vermelho) — ausente, endereço errado, etc.

Cada card no kanban mostra:

- Nº do pedido (ex: DAN-00042)
- Nome do cliente
- Resumo dos itens (ex: "P13 x2, Água 20L x1")
- Zona/bairro
- Tempo desde criação (ex: "há 15 min")
- Forma de pagamento (ícone)
- Ao clicar no card → abre detalhes completos

**Filtros no topo:**

- Buscar por nome/número
- Filtrar por zona
- Filtrar por entregador
- Data (hoje por padrão)

### 6. DETALHES DO PEDIDO (modal/drawer)

Ao clicar em um card do kanban:

- Nº pedido: DAN-00042
- Cliente: Maria Aparecida | 📞 (44) 99999-1234
- Endereço completo + link Google Maps
- Itens com qtd e preço
- Total + frete + desconto = TOTAL FINAL
- Forma de pagamento
- Status atual (badge)
- Histórico de status (timeline):

  ```
  14:30 — Criado (Atendente 01)
  14:35 — Em separação
  14:50 — Saiu para entrega (Entregador 02)
  ```

- Botões de ação (mudam conforme status):
  - "Enviar para Separação"
  - "Atribuir Entregador" → dropdown com os 4
  - "Confirmar Entrega"
  - "Registrar Problema"

### 7. TELA DE ENTREGAS (mobile-first para entregador)

**Topo:**

- "Minhas Entregas — Hoje"
- Badge: "3 pendentes, 5 concluídas"

**Lista de entregas do dia:**
Cada item:

- Nº pedido + nome cliente
- Endereço resumido
- Botão "📞 Ligar"
- Botão "📍 Navegar" (abre Google Maps)
- Itens a entregar (ex: P13 x2, Galão 20L x1)
- Forma de pagamento (💳 Maquininha)
- Status badge

**Ao clicar → abre detalhes:**

- Endereço completo
- Dados do cliente
- Botões de ação:
  - "Confirmar Carregamento" (antes de sair)
  - "Saiu para Entrega" (notifica cliente auto)
  - "Confirmar Entrega" → abre modal:
    - "Quem recebeu?" (campo texto)
    - "Pagamento confirmado?" (sim/não)
    - Botão "✅ Entregue"

### 8. ESTOQUE (dupla visão)

**Abas no topo:**

- Estoque de Venda
- Estoque de Casco

**Aba: Estoque de Venda:**
Tabela com:

- Produto | Qtd Atual | Mínimo | Status (OK/BAIXO) | Ações
- Linha vermelha se estoque abaixo do mínimo
- Botão "+ Entrada" para registrar chegada de produto

**Aba: Estoque de Casco:**
Cards grandes:

```
┌─────────────────┐  ┌─────────────────┐
│    P13 VAZIO    │  │    P13 CHEIO    │
│                 │  │                 │
│      25         │  │      40         │
│                 │  │                 │
│  Mín: 10 ✅     │  │  Mín: 10 ✅     │
└─────────────────┘  └─────────────────┘

┌─────────────────┐  ┌─────────────────┐
│    P5 VAZIO     │  │    P45 VAZIO    │
│                 │  │                 │
│      8          │  │      3 🔴       │
│                 │  │                 │
│  Mín: 5 ✅      │  │  Mín: 3 🔴      │
└─────────────────┘  └─────────────────┘
```

- Botão "Registrar Movimento" → modal:
  - Tipo: Entrada / Saída / Perda / Empréstimo cliente
  - Tipo de casco
  - Quantidade
  - Observação

### 9. CLIENTES (lista + busca)

- Barra de busca (nome, telefone, endereço)
- Tabela:
  - Nome | Telefone | Bairro | Zona | Últ. Pedido | Qtd Pedidos | Ações
- Ao clicar no cliente → abre ficha completa:
  - Dados pessoais
  - Endereço
  - Histórico de pedidos (últimos 10)
  - Frequência média (ex: "pede a cada 15 dias")
  - Total gasto (últimos 90 dias)
  - Observações

### 10. CONFIGURAÇÕES

- Dados da empresa (nome, telefone, endereço)
- Zonas de entrega + valor do frete por zona
- Catálogo de produtos (editar preços)
- Usuários do sistema (listar, editar, adicionar)
- Mínimos de estoque (configurar alertas)

## 🔔 Notificações e Alertas

- Toast no topo quando chega mensagem nova na fila
- Badge vermelho no sidebar contando mensagens não atendidas
- Alerta sonoro opcional (toggle) quando mensagem > 3 min sem resposta
- Confirmação visual ao mover card no kanban

## 📊 Dados de Exemplo (mock)

Popule o sistema com dados fictícios para demonstração:

**Clientes (5 exemplos):**

1. Maria Aparecida — (44) 99901-1111 — Zona 2 — Rua das Flores, 123
2. João Restaurante — (44) 99902-2222 — Centro — Av. Brasil, 456
3. Ana Paula Silva — (44) 99903-3333 — Zona 3 — Rua Paraná, 789
4. Carlos Oliveira — (44) 99904-4444 — Industrial — Rua Amapá, 321
5. Escola Municipal — (44) 99905-5555 — Parque Presidente — Rua Ceará, 654

**Pedidos hoje (8 exemplos):**

- DAN-00041 — Maria Aparecida — P13 x2, Água 20L x1 — R$ 232 — Novo
- DAN-00042 — João Restaurante — P45 x1 — R$ 380 — Em Separação
- DAN-00043 — Ana Paula — P13 x1 — R$ 110 — Saiu p/ Entrega
- DAN-00044 — Carlos Oliveira — P13 x3, Mangueira 1m x1 — R$ 345 — Entregue
- DAN-00045 — Escola Municipal — Água 20L x10 — R$ 120 — Entregue
- DAN-00046 — Fernanda Costa — P13 x1 — R$ 110 — Problema (ausente)
- DAN-00047 — Posto Ipiranga — P45 x2 — R$ 760 — Novo
- DAN-00048 — Maria Aparecida — P5 x1 — R$ 65 — Novo

**Mensagens na fila (3 exemplos):**

- Maria: "Oi, preciso de 2 botijões P13 urgente!" — há 2 min (verde)
- Posto Ipiranga: "Podem mandar 2 P45 hoje?" — há 4 min (amarelo)
- Fernanda: "Meu pedido chegou? Ninguém aparece!" — há 8 min (vermelho piscando)

## ⚡ Requisitos Técnicos

- React + Vite + TailwindCSS
- React Router para navegação
- Componentes reutilizáveis (Button, Badge, Card, Modal)
- Responsivo em TODAS as telas
- Ícones: Lucide React
- Estado global: Zustand ou Context API
- Simular dados com mock (sem backend real por enquanto)
- Drag and drop no kanban: @dnd-kit ou react-beautiful-dnd
- Animações suaves (Framer Motion opcional)

## 🏷️ Perfis de Acesso (simular com toggle no topo)

Criar um seletor no topo da tela para alternar entre perfis e ver a diferença:

- **DO** (Dono) → vê tudo
- **AT** (Atendente) → vê Fila + Pedidos + Clientes
- **SP** (Separador) → vê Estoque + Separação
- **EN** (Entregador) → vê só rota do dia + confirmações

Quando trocar de perfil, esconder/mostrar menus e limitar acesso.

---

IMPORTANTE: Crie TODAS as telas descritas acima com dados mock. O design deve ser profissional, limpo e intuitivo. Priorize a experiência mobile já que entregadores e atendentes usarão no celular.

Comece pela tela de Login, depois Dashboard, depois Fila de Atendimento (prioridade máxima), depois Kanban de Pedidos.
