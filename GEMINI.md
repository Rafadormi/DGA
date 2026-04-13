# ⛴️ GEMINI.md — Manual de Bordo DGA

## 📍 O Projeto: DANIELLE ÁGUA E GÁS (CRM)
Este é um sistema robusto para gestão de distribuidoras de gás e água, focado em entregas, controle de estoque (cheio/vazio) e atendimento omnichannel.

---

## 🛠️ Stack Tecnológica
- **Backend:** Node.js (Express) na porta `:3001`
- **Frontend:** React + Vite na porta `:5173`
- **Database:** PostgreSQL 15 na porta `:5432`
- **Cache/Fila:** Redis 7 na porta `:6379`
- **Infra:** Docker Compose

---

## 🚀 Comandos Rápidos
```bash
# Iniciar tudo
docker-compose up -d

# Ver status dos serviços
docker-compose ps

# Logs do Backend
docker-compose logs -f backend

# Logs do Frontend
docker-compose logs -f frontend
```

---

## 📂 Organização de Arquivos
- `/backend`: Lógica da API e conexão com DB.
- `/frontend`: Interface customizada **AMARO_Modus** (React/Vite).
- `/database`: Arquivos SQL de inicialização (`schema.sql`).
- `/amaromodus`: **[PROTEGIDO]** Não deve ser commitado.

---

## ⚠️ Regras de Ouro
1. **Estoque Duplo:** Sempre manter separação entre `estoque_venda` (cheio) e `estoque_casco` (vazio).
2. **WhatsApp:** Toda integração de mensagens deve passar pelo Redis (fila).
3. **Segurança:** Nunca subir o `.env` ou a pasta `amaromodus`.

---

## ⚓ Log de Navegação (Últimas Atividades)
- [2026-04-12] - Ajuste das portas do frontend no `docker-compose.yml` (mapeado :5173 -> :3000).
- [2026-04-12] - Limpeza da raiz e atualização do `.gitignore`.
- [2026-04-12] - Criação deste Manual de Bordo (`GEMINI.md`).
