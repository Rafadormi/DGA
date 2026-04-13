# 🚀 CRM DANIELLE GÁS E ÁGUA
> Documento de contexto para continuidade do desenvolvimento com Qwen (IA)

---

## 📋 VISÃO GERAL

**Projeto**: Sistema CRM + Operação para distribuidora de gás e água  
**Local**: Umuarama-PR (atendimento regional)  
**Objetivo Principal**: Reduzir tempo de resposta de ~2h → <5 minutos  
**Público**: 1.450+ clientes cadastrados, 4 entregadores, equipe AT/SP/DO  

---

## 🎯 REGRAS DE NEGÓCIO (NÃO NEGOCIÁVEIS)

1. **Atendimento < 5 min**: Alerta visual + notificação se mensagem aguardar > 3 min
2. **Pagamento simplificado**: 
   - ✅ Maquininha (entregador leva) → registro manual no sistema
   - ✅ PIX → QR Code + "copie e cole" enviado via WhatsApp
   - ❌ Sem integração complexa com maquininha no MVP
3. **Impressão operacional**: Ficha de separação (SP) + Ordem de entrega (EN) em 1 clique
4. **Omnichannel MVP**: Começar com WhatsApp → depois Instagram/Facebook
5. **Cliente primeiro**: Qualquer funcionalidade deve passar no teste: "Isso acelera o atendimento?"

---

## 🖥️ INFRAESTRUTURA (VPS ICP CORE)

```yaml
CPU: 4 vCore AMD EPYC 2.6GHz
RAM: 6 GB
Disco: 100 GB SSD
OS: Ubuntu + ICP Panel
Rede: 1 Gbps, 30 TB saída, Anti-DDoS
Acesso: Root + Docker nativo