# 🛠️ Manual de Manutenção Técnica — DGA

Este documento descreve como manter e atualizar o sistema **Danielle Água e Gás (AMARO_Modus)**.

## 🏗️ Arquitetura do Sistema
O sistema é composto por 4 serviços principais rodando em Docker:
1.  **Frontend (React/Vite):** Interface do usuário. Porta `:5173`.
2.  **Backend (Node.js/Express):** API de negócios. Porta `:3001`.
3.  **Database (PostgreSQL):** Armazenamento de dados. Porta `:5432`.
4.  **Cache/Fila (Redis):** Gerenciamento de mensagens e tarefas. Porta `:6379`.

---

## 🔄 Como Atualizar o Código (Fluxo de Trabalho)

Se você estiver fazendo mudanças no Frontend em outra pasta e quiser trazê-las para cá:

1.  **Copiar os arquivos:** Substitua o conteúdo da pasta `/frontend` pelos novos arquivos.
2.  **Reconstruir o Docker:** Sempre que mudar algo no código do Frontend ou Backend, você **PRECISA** rodar:
    ```bash
    docker-compose up -d --build
    ```
    *Isso garante que o Docker "leia" as suas mudanças e as aplique no navegador.*

---

## 🗄️ Manutenção do Banco de Dados
O esquema do banco está em `database/schema.sql`.
- Para resetar o banco (CUIDADO: APAGA TUDO):
  ```bash
  docker-compose down -v
  docker-compose up -d
  ```

---

## ⚠️ Problemas Comuns (Troubleshooting)

### 1. "A porta 3001 (ou 5173) já está em uso"
Isso acontece se você tentar rodar o sistema duas vezes ou se outro programa usar a porta.
**Solução:** 
```bash
docker-compose down
```
E verifique se não há outros terminais abertos rodando o projeto.

### 2. "As mudanças no código não aparecem no navegador"
O Docker pode estar usando uma versão antiga ("cache").
**Solução:** Use o comando de build forçado:
```bash
docker-compose up -d --build --force-recreate
```

### 3. "Erro de conexão com o Banco de Dados"
Verifique se o contêiner `danielle_postgres` está rodando:
```bash
docker-compose ps
```

---

## 📝 Notas de Versão (AMARO_Modus)
- O sistema utiliza **Vite** no frontend, o que o torna muito rápido.
- O mapeamento de porta no Docker é `5173 (Windows) -> 3000 (Contêiner)`.
