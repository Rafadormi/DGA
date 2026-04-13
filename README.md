# CRM Danielle Gás e Água

Sistema de pedidos, comandas e OS para distribuidora de gás e água.

---

## 🚀 Como Rodar Local (seu PC com Docker)

```bash
# 1. Subir banco de dados
docker-compose up -d

# 2. Verificar se está rodando
docker-compose ps

# 3. Ver logs
docker-compose logs -f postgres
```

O PostgreSQL já sobe com o `schema.sql` executado automaticamente.

---

## 📋 Estrutura do Projeto

```
DGA/
├── database/
│   └── schema.sql          ← Banco completo (tabelas + dados iniciais)
├── backend/                 ← (em breve) API Node.js
├── frontend/                ← (em breve) React
├── docker-compose.yml       ← Sobe PostgreSQL + Redis local
└── README.md                ← Este arquivo
```

---

## 🗄️ O Que Tem no Banco

### Tabelas Principais
| Tabela | Para Que Serve |
|--------|---------------|
| `clientes` | Cadastro completo dos 1.450+ clientes |
| `categorias` | Gás, Água, Acessórios |
| `produtos` | Catálogo com preços simbólicos |
| `estoque_venda` | Produtos prontos para entrega |
| `estoque_casco` | Botijões/galões vazios (casco) |
| `pedidos` | Pedidos/Comandas/OS com status |
| `pedido_itens` | Itens de cada pedido |
| `usuarios` | DO, AT, SP, EN (perfis de acesso) |
| `entregas` | Rotas dos entregadores |
| `mensagens` | Fila omnichannel (WhatsApp, etc) |
| `notificacoes` | Envios automáticos |
| `pedido_historico` | Audit trail de status |

### Dois Estoques Separados
1. **estoque_venda** — produtos prontos (gás cheio, água galão)
2. **estoque_casco** — recipientes vazios (P13, P5, P45, Galão 20L)

---

## 📦 Produtos Cadastrados (TABELA REAL — Danielle Unificada)

### GÁS GLP (Liquigás)
| Código | Produto | Preço | Tipo |
|--------|---------|-------|------|
| GLP001-CH | Botijão P13 — CASCO CHEIO | R$ 120,00 | Recarga |
| GLP001-CV | Botijão P13 — CASCO VAZIO | R$ 77,50 | Venda casco |
| GLP002-CH | Botijão P5 — CASCO CHEIO | R$ 70,00 | Recarga |
| GLP002-CV | Botijão P5 — CASCO VAZIO | R$ 50,00 | Venda casco |
| GLP003-CH | Botijão P45 — CASCO CHEIO | R$ 470,00 | Recarga |
| GLP003-CV | Botijão P45 — CASCO VAZIO | R$ 215,00 | Venda casco |
| GLP004 | Kit instalação gás | Sob consulta | Venda |

### ÁGUAS E BEBIDAS
| Código | Produto | Preço |
|--------|---------|-------|
| AGU001-CH | Galão 20L — CHEIO (sem gás) | R$ 20,00 |
| AGU001-GV | Galão 20L — VAZIO | R$ 25,00 |
| AGU002 | Garrafão 5L | R$ 10,00 |
| AGU003-2L | Garrafa PET 2L (com/sem gás) | R$ 5,50 |
| AGU003-1L | Garrafa PET 1L (com/sem gás) | R$ 4,00 |
| AGU003-500 | Garrafa PET 500ml (com/sem gás) | R$ 2,75 |
| AGU004-200 | Copo selado 200ml (cx) | R$ 10,00 |
| AGU004-300 | Copo selado 300ml (cx) | R$ 12,50 |
| AGU005-500 | Água de coco 500ml | R$ 6,50 |
| AGU005-1L | Água de coco 1L | R$ 10,00 |

### ACESSÓRIOS E EQUIPAMENTOS
| Código | Produto | Preço |
|--------|---------|-------|
| ACE001 | Regulador de pressão (registro) | R$ 25,00 |
| ACE002 | Mangueira para gás | R$ 32,50 |
| ACE003 | Abraçadeiras metálicas | R$ 10,00 |
| ACE004 | Agulhinha de limpeza | R$ 5,50 |
| ACE005 | Bebedouro elétrico 20L | R$ 250,00 |
| ACE006-P | Suporte galão — PLÁSTICO | R$ 22,50 |
| ACE006-M | Suporte galão — MADEIRA | R$ 37,50 |

**Marcas de referência:** Safira, Cristal, Fontana Oro (águas) | Aliança, Alado, Blukit, Plastubos, Ibirá, Vonder, Tramontina (acessórios)

---

## 👥 Usuários Iniciais

| Nome | Perfil | Função |
|------|--------|--------|
| Danielle (Dono) | DO | Acesso total |
| Atendente 01 | AT | Fila + Pedidos |
| Separador 01 | SP | Estoque + Separação |
| Entregador 01-04 | EN | Rotas de entrega |

---

## 🎯 Próximos Passos

- [ ] Rodar `docker-compose up -d` para testar local
- [ ] Criar backend Node.js (API de pedidos)
- [ ] Gerar frontend no Lovable.dev
- [ ] Conectar Evolution API (WhatsApp)
