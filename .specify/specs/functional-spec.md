# 📋 ESPECIFICAÇÃO FUNCIONAL — CRM Danielle Gás e Água

**Versão:** 1.0
**Data:** 10 de abril de 2026
**Status:** ✅ Aprovada

---

## 1. Contexto

### 1.1 O Problema
A distribuidora **Danielle Gás e Água** (Umuarama - PR) atende 1.450+ clientes via WhatsApp. O atendimento atual é manual, demora até **2 horas** para responder. Não há controle de pedidos, estoque de cascos (botijões vazios) é feito de cabeça, e entregadores não têm rota organizada.

### 1.2 O Objetivo
Criar um CRM que:
- Reduza tempo de resposta de **2h → menos de 5 minutos**
- Organize pedidos em **kanban visual**
- Controle **dois estoques separados**: produtos prontos e cascos/galões vazios
- Notifique clientes automaticamente em cada etapa
- Dê ao entregador **rota do dia** no celular

### 1.3 O Que NÃO Será Feito
- Módulo fiscal (SPED, NFC-e, SAT, IBS/CBS)
- Gateway de pagamento online
- Integração com maquininha de cartão
- Contabilidade automatizada

---

## 2. Personas

### 2.1 Danielle (DO — Dono)
- **Quer:** ver tudo que acontece na empresa em um painel
- **Dores:** não sabe quantos pedidos teve hoje, não vê gargalos
- **História:** "Como dona, quero ver dashboard com KPIs para tomar decisões rápidas."

### 2.2 Atendente (AT)
- **Quer:** responder clientes rápido, criar pedidos sem erro
- **Dores:** fila de mensagens bagunçada, demora para encontrar dados do cliente
- **História:** "Como atendente, quero ver fila de mensagens com tempo de espera para priorizar quem aguarda mais."

### 2.3 Separador (SP)
- **Quer:** saber o que separar, dar baixa no estoque fácil
- **Dores:** não sabe o que saiu ou entrou, estoque sempre errado
- **História:** "Como separador, quero lista de separação do dia para preparar pedidos corretamente."

### 2.4 Entregador (EN) — 4 pessoas
- **Quer:** ver rota do dia, confirmar entrega com 1 clique
- **Dores:** sem endereço claro, sem contato do cliente, sem confirmar se pagou
- **História:** "Como entregador, quero minha lista de entregas com endereço e botão de confirmar para trabalhar rápido."

### 2.5 Cliente (externo — não usa o sistema)
- **Quer:** ser respondido rápido, receber status do pedido
- **Dores:** demora de resposta, sem previsão de entrega
- **Canal:** WhatsApp (principal), Instagram, Facebook (futuro)

---

## 3. Requisitos Funcionais

### RF01 — Atendimento Omnichannel
- **Como:** Atendente
- **Quero:** ver fila de mensagens de WhatsApp com tempo de espera
- **Para:** responder em menos de 5 minutos
- **Critérios:**
  - Mensagens ordenadas por tempo de chegada
  - Timer visual: verde (<3 min), amarelo (3-5 min), vermelho (>5 min piscando)
  - Botão "Assumir" trava conversa para aquele atendente
  - Notificação sonora opcional para mensagens novas

### RF02 — Criação Rápida de Pedido
- **Como:** Atendente
- **Quero:** criar pedido em menos de 1 minuto
- **Para:** confirmar com cliente na hora
- **Critérios:**
  - Busca de cliente por telefone (autocomplete)
  - Se não encontrar: form rápido (nome, tel, endereço, bairro)
  - Seleção de produtos com [+][-] e preço visível
  - Checkbox "devolve casco?" para produtos de gás/água
  - Resumo com total antes de confirmar

### RF03 — Kanban de Pedidos
- **Como:** Qualquer usuário logado
- **Quero:** ver todos os pedidos do dia em colunas de status
- **Para:** saber o que precisa de ação
- **Critérios:**
  - 5 colunas: Novo | Em Separação | Saiu p/ Entrega | Entregue | Problema
  - Drag and drop para mudar status
  - Card mostra: nº pedido, cliente, itens resumo, zona, tempo
  - Filtros: busca, zona, entregador, data
  - Clique abre detalhes completos

### RF04 — Controle de Dois Estoques
- **Como:** Separador / Dono
- **Quero:** ver e gerenciar estoque de venda e estoque de casco separadamente
- **Para:** nunca ficar sem produto nem perder casco
- **Critérios:**
  - Aba "Estoque de Venda": produtos prontos com quantidade e mínimo
  - Aba "Estoque de Casco": cards grandes mostrando vazio/cheio/em cliente
  - Alerta vermelho quando abaixo do mínimo
  - Registrar movimento: entrada, saída, perda, empréstimo

### RF05 — Rota de Entrega
- **Como:** Entregador
- **Quero:** ver minhas entregas do dia no celular
- **Para:** trabalhar sem papel e confirmar com 1 clique
- **Critérios:**
  - Lista ordenada por proximidade (ou manual)
  - Cada item: endereço, contato do cliente, itens, forma de pagamento
  - Botão "Ligar" e "Navegar" (Google Maps)
  - Fluxo: Confirmar Carregamento → Saiu p/ Entrega → Confirmar Entrega
  - Ao confirmar: perguntar "quem recebeu?" + "pagamento ok?"

### RF06 — Notificações Automáticas
- **Como:** Sistema (N8N + Evolution API)
- **Quero:** enviar WhatsApp automático em eventos-chave
- **Para:** cliente nunca ficar no limbo
- **Critérios:**
  - Pedido criado → "Seu pedido foi confirmado!"
  - Saiu p/ entrega → "Saiu para entrega! Previsão: até 1h"
  - Entregue → "Pedido entregue! Obrigado!"
  - Alerta interno → atendente se mensagem > 3 min sem resposta

### RF07 — Dashboard do Dono
- **Como:** Dono (DO)
- **Quero:** ver métricas do dia em tempo real
- **Para:** tomar decisões rápidas
- **Critérios:**
  - 4 cards: pedidos hoje, entregas pendentes, tempo médio resposta, faturamento dia
  - Gráfico últimos 7 dias
  - Alertas de estoque baixo
  - Últimos 5 pedidos com status

### RF08 — Cadastro de Clientes
- **Como:** Atendente / Dono
- **Quero:** buscar, criar e editar clientes
- **Para:** manter base atualizada
- **Critérios:**
  - Busca por nome, telefone, endereço
  - Ficha completa: dados, endereço, histórico de pedidos, frequência
  - Marcar como "contrato ativo" (clientes mensais)

---

## 4. Regras de Negócio

### RN01 — Numeração de Pedido
- Formato: `DAN-XXXXX` (sequencial, 5 dígitos)
- Inicia em DAN-00001

### RN02 — Baixa de Estoque (Venda)
- Ao confirmar pedido → baixa automática nos produtos do `estoque_venda`
- Se produto envolver casco cheio → lógica de casco (RN03)

### RN03 — Controle de Casco
- Vender botijão cheio (GLP001-CH, GLP002-CH, GLP003-CH):
  - Cliente devolve casco: `estoque_casco.vazio + 1`
  - Cliente não devolve: `estoque_casco.vazio - 1` (ele ficou com o casco)
- Mesma lógica para galão 20L (AGU001-CH → AGU001-GV)

### RN04 — Estoque Negativo
- **Proibido.** Sistema bloqueia tentativa de baixa sem estoque suficiente.
- Mostra alerta: "Estoque insuficiente. Restam X unidades."

### RN05 — Forma de Pagamento
- PIX: sistema gera QR Code + copia e cola (envia no WhatsApp)
- Dinheiro: registro manual, campo para valor recebido e troco
- Maquininha: registro manual pós-entrega (débito/crédito)

### RN06 — Filtro de Acesso por Perfil
- DO: vê tudo
- AT: vê fila, pedidos, clientes (estoque = leitura)
- SP: vê estoque, separação (sem dados de clientes)
- EN: vê só entregas atribuídas a ele

---

## 5. Dados de Entrada e Saída

### Entrada
| Origem | Dados |
|--------|-------|
| WhatsApp (Evolution API) | Mensagens do cliente, número, timestamp |
| Atendente | Pedido, seleção de produtos, forma de pagamento |
| Separador | Confirmação de separação, movimentação de estoque |
| Entregador | Confirmação de entrega, nome de quem recebeu |

### Saída
| Destino | Dados |
|---------|-------|
| WhatsApp do cliente | Confirmação de pedido, status, QR Code PIX |
| Dashboard | Métricas, gráficos, alertas |
| Entregador | Lista de entregas, endereço, contato |
| Banco | Pedidos, movimentações, audit trail |

---

## 6. Critérios de Aceite do MVP

| # | Critério | Meta |
|---|----------|------|
| 1 | Tempo de resposta inicial | < 5 minutos |
| 2 | Criação de pedido | < 1 minuto |
| 3 | Notificação automática de status | 100% dos pedidos |
| 4 | Controle de dois estoques (venda + casco) | Funcional |
| 5 | Kanban com drag-and-drop | Funcional |
| 6 | Entregador confirma entrega no celular | Funcional |
| 7 | Dashboard com métricas do dia | Funcional |
| 8 | Sistema roda no VPS com Docker | Sem erros |

---

## 7. Escopo Excluído (NÃO FAZER)

- [ ] Módulo fiscal (SPED, NFC-e, SAT, MFE, IBS/CBS)
- [ ] Integração com maquininha de cartão
- [ ] Gateway de pagamento online
- [ ] Contabilidade automatizada
- [ ] Relatórios tributários
- [ ] Integração com ERPs externos
- [ ] App nativo mobile (usar web mobile responsivo)

---

> *"Se não está nesta spec, não entra no MVP."*
