-- ============================================
-- Migração: Adicionar tabela de perfis e atualizar usuários
-- ============================================

-- Tabela de perfis de acesso
CREATE TABLE IF NOT EXISTS perfis (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(10) UNIQUE NOT NULL,  -- DO, AT, SP, EN
    descricao TEXT,
    nivel INTEGER NOT NULL,  -- 1=maior, 2=medio, 3=menor (para hierarquia)
    criado_em TIMESTAMP DEFAULT NOW()
);

-- Inserir perfis padrão
INSERT INTO perfis (nome, descricao, nivel) VALUES
('DO', 'Dono/Administrador - Acesso total', 1),
('AT', 'Atendente - Fila de atendimento e pedidos', 2),
('SP', 'Separador - Estoque e separação', 2),
('EN', 'Entregador - Entregas e confirmações', 3)
ON CONFLICT (nome) DO NOTHING;

-- Adicionar coluna perfil_id na tabela usuarios
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS perfil_id INTEGER REFERENCES perfis(id);

-- Migrar dados: preencher perfil_id baseado na coluna perfil antiga
UPDATE usuarios 
SET perfil_id = p.id 
FROM perfis p 
WHERE usuarios.perfil = p.nome AND usuarios.perfil_id IS NULL;

-- Adicionar coluna ultimo_acesso
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS ultimo_acesso TIMESTAMP;

-- Tornar perfil_id NOT NULL após migração
-- ALTER TABLE usuarios ALTER COLUMN perfil_id SET NOT NULL;

-- Adicionar coluna senha_hash (será usada no lugar de senha)
-- ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS senha VARCHAR(255);

-- Para MVP: definir senha padrão para usuários existentes (123456)
-- UPDATE usuarios SET senha = '$2b$10$Xz...';  -- bcrypt hash de '123456'

-- Adicionar colunas que faltam em pedidos
ALTER TABLE pedidos ADD COLUMN IF NOT EXISTS zona VARCHAR(50);
ALTER TABLE pedidos ADD COLUMN IF NOT EXISTS forma_pagamento VARCHAR(30);
ALTER TABLE pedidos ADD COLUMN IF NOT EXISTS total DECIMAL(10,2);

-- Adicionar colunas que faltam em estoque_venda
ALTER TABLE estoque_venda ADD COLUMN IF NOT EXISTS atualizado_em TIMESTAMP DEFAULT NOW();

-- Adicionar colunas que faltam em mensagens
ALTER TABLE mensagens ADD COLUMN IF NOT EXISTS ultimo_conteudo TEXT;
ALTER TABLE mensagens ADD COLUMN IF NOT EXISTS assumido_em TIMESTAMP;
ALTER TABLE mensagens ADD COLUMN IF NOT EXISTS finalizado_em TIMESTAMP;
ALTER TABLE mensagens ADD COLUMN IF NOT EXISTS atendente_id INTEGER REFERENCES usuarios(id);

-- Atualizar status padrão de pedidos para formato correto
-- UPDATE pedidos SET status = 'NOVO' WHERE status = 'novo';
-- UPDATE pedidos SET status = 'EM_SEPARACAO' WHERE status = 'em_separacao';
-- UPDATE pedidos SET status = 'SAIU_ENTREGA' WHERE status = 'saiu_entrega';
-- UPDATE pedidos SET status = 'ENTREGUE' WHERE status = 'entregue';
