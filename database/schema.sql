-- ============================================
-- CRM Danielle Gás e Água
-- Schema Completo do Banco de Dados
-- ============================================

-- 1. CLIENTES
CREATE TABLE IF NOT EXISTS clientes (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    telefone VARCHAR(20) UNIQUE NOT NULL,
    cpf_cnpj VARCHAR(18),
    endereco TEXT,
    numero VARCHAR(20),
    complemento VARCHAR(100),
    bairro VARCHAR(100),
    zona VARCHAR(50),
    cidade VARCHAR(100) DEFAULT 'Umuarama',
    estado VARCHAR(2) DEFAULT 'PR',
    cep VARCHAR(10),
    observacoes TEXT,
    tipo_cliente VARCHAR(20) DEFAULT 'residencial',
    contrato_ativo BOOLEAN DEFAULT false,
    ativo BOOLEAN DEFAULT true,
    criado_em TIMESTAMP DEFAULT NOW(),
    atualizado_em TIMESTAMP DEFAULT NOW()
);

-- 2. CATEGORIAS DE PRODUTOS
CREATE TABLE IF NOT EXISTS categorias (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    descricao TEXT,
    ativo BOOLEAN DEFAULT true
);

-- 3. PRODUTOS (catálogo)
CREATE TABLE IF NOT EXISTS produtos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    categoria_id INTEGER REFERENCES categorias(id),
    descricao TEXT,
    preco_venda DECIMAL(10,2),
    unidade VARCHAR(20) DEFAULT 'unidade',
    codigo_produto VARCHAR(20) UNIQUE,
    tipo VARCHAR(30),
    modelo VARCHAR(100),
    aplicacao TEXT,
    comercializacao VARCHAR(50),
    ativo BOOLEAN DEFAULT true,
    criado_em TIMESTAMP DEFAULT NOW()
);

-- 4. ESTOQUE DE VENDA
CREATE TABLE IF NOT EXISTS estoque_venda (
    id SERIAL PRIMARY KEY,
    produto_id INTEGER REFERENCES produtos(id),
    quantidade INTEGER DEFAULT 0,
    minimo INTEGER DEFAULT 10,
    atualizado_em TIMESTAMP DEFAULT NOW()
);

-- 5. ESTOQUE DE CASCO
CREATE TABLE IF NOT EXISTS estoque_casco (
    id SERIAL PRIMARY KEY,
    tipo_casco VARCHAR(50) NOT NULL,
    quantidade_vazio INTEGER DEFAULT 0,
    quantidade_cheio INTEGER DEFAULT 0,
    quantidade_cliente INTEGER DEFAULT 0,
    minimo INTEGER DEFAULT 5,
    observacoes TEXT,
    atualizado_em TIMESTAMP DEFAULT NOW()
);

-- 6. PEDIDOS
CREATE TABLE IF NOT EXISTS pedidos (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER REFERENCES clientes(id),
    numero_pedido VARCHAR(20) UNIQUE,
    status VARCHAR(30) DEFAULT 'NOVO',
    canal VARCHAR(20) DEFAULT 'whatsapp',
    observacoes TEXT,
    valor_total DECIMAL(10,2),
    valor_frete DECIMAL(10,2) DEFAULT 0,
    desconto DECIMAL(10,2) DEFAULT 0,
    forma_pagamento VARCHAR(30),
    total DECIMAL(10,2),
    pago BOOLEAN DEFAULT false,
    entregador_id INTEGER REFERENCES usuarios(id),
    zona VARCHAR(50),
    criado_em TIMESTAMP DEFAULT NOW(),
    atualizado_em TIMESTAMP DEFAULT NOW(),
    entregue_em TIMESTAMP
);

-- 7. ITENS DO PEDIDO
CREATE TABLE IF NOT EXISTS pedido_itens (
    id SERIAL PRIMARY KEY,
    pedido_id INTEGER REFERENCES pedidos(id) ON DELETE CASCADE,
    produto_id INTEGER REFERENCES produtos(id),
    quantidade INTEGER NOT NULL,
    preco_unitario DECIMAL(10,2),
    subtotal DECIMAL(10,2) GENERATED ALWAYS AS (quantidade * preco_unitario) STORED,
    envolve_casco BOOLEAN DEFAULT false,
    tipo_casco VARCHAR(50)
);

-- 8. PERFIS DE ACESSO
CREATE TABLE IF NOT EXISTS perfis (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(10) UNIQUE NOT NULL,
    descricao TEXT,
    nivel INTEGER NOT NULL,
    criado_em TIMESTAMP DEFAULT NOW()
);

-- 9. USUÁRIOS DO SISTEMA
CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    perfil_id INTEGER REFERENCES perfis(id),
    perfil VARCHAR(10),
    telefone VARCHAR(20),
    email VARCHAR(255),
    senha VARCHAR(255),
    ativo BOOLEAN DEFAULT true,
    ultimo_acesso TIMESTAMP,
    criado_em TIMESTAMP DEFAULT NOW()
);

-- 10. ENTREGAS
CREATE TABLE IF NOT EXISTS entregas (
    id SERIAL PRIMARY KEY,
    pedido_id INTEGER REFERENCES pedidos(id),
    entregador_id INTEGER REFERENCES usuarios(id),
    status VARCHAR(20) DEFAULT 'pendente',
    endereco_entrega TEXT,
    telefone_cliente VARCHAR(20),
    saida_em TIMESTAMP,
    retorno_em TIMESTAMP,
    confirmacao_cliente VARCHAR(20),
    observacoes TEXT,
    criado_em TIMESTAMP DEFAULT NOW()
);

-- 11. MENSAGENS
CREATE TABLE IF NOT EXISTS mensagens (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER REFERENCES clientes(id),
    canal VARCHAR(20) NOT NULL,
    direcao VARCHAR(10) NOT NULL,
    conteudo TEXT NOT NULL,
    ultimo_conteudo TEXT,
    status VARCHAR(20) DEFAULT 'aguardando',
    atendente_id INTEGER REFERENCES usuarios(id),
    assumido_em TIMESTAMP,
    finalizado_em TIMESTAMP,
    primeira_resposta_em TIMESTAMP,
    criado_em TIMESTAMP DEFAULT NOW()
);

-- 12. NOTIFICAÇÕES
CREATE TABLE IF NOT EXISTS notificacoes (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER REFERENCES clientes(id),
    tipo VARCHAR(50),
    canal_envio VARCHAR(20),
    conteudo TEXT,
    status_envio VARCHAR(20) DEFAULT 'pendente',
    enviado_em TIMESTAMP,
    criado_em TIMESTAMP DEFAULT NOW()
);

-- 13. HISTÓRICO DE STATUS DO PEDIDO
CREATE TABLE IF NOT EXISTS pedido_historico (
    id SERIAL PRIMARY KEY,
    pedido_id INTEGER REFERENCES pedidos(id) ON DELETE CASCADE,
    status_antigo VARCHAR(30),
    status_novo VARCHAR(30),
    usuario_id INTEGER REFERENCES usuarios(id),
    observacao TEXT,
    criado_em TIMESTAMP DEFAULT NOW()
);


-- ============================================
-- DADOS INICIAIS (SEED)
-- ============================================

-- Perfis de acesso
INSERT INTO perfis (nome, descricao, nivel) VALUES
('DO', 'Dono/Administrador - Acesso total', 1),
('AT', 'Atendente - Fila de atendimento e pedidos', 2),
('SP', 'Separador - Estoque e separação', 2),
('EN', 'Entregador - Entregas e confirmações', 3)
ON CONFLICT (nome) DO NOTHING;

-- Categorias
INSERT INTO categorias (nome, descricao) VALUES
('Gás GLP', 'Botijões de gás liquefeito de petróleo — Liquigás'),
('Águas e Bebidas', 'Galões, garrafas e bebidas — Safira, Cristal, Fontana Oro'),
('Acessórios e Equipamentos', 'Reguladores, mangueiras, suportes, bebedouros')
ON CONFLICT DO NOTHING;

-- Produtos
INSERT INTO produtos (nome, categoria_id, descricao, preco_venda, unidade, codigo_produto, tipo, modelo, aplicacao, comercializacao) VALUES
('Botijão P13 — CASCO CHEIO', 1, '13kg — Cozinhas residenciais, comércio pequeno', 120.00, 'unidade', 'GLP001-CH', 'casco_cheio', '13 kg', 'Cozinhas residenciais, comércio pequeno', 'Recarga'),
('Botijão P13 — CASCO VAZIO', 1, '13kg — Venda do casco vazio', 77.50, 'unidade', 'GLP001-CV', 'casco_vazio', '13 kg', 'Cozinhas residenciais, comércio pequeno', 'Venda casco'),
('Botijão P5 — CASCO CHEIO', 1, '5kg — Baixo consumo, fogareiros, trailers', 70.00, 'unidade', 'GLP002-CH', 'casco_cheio', '5 kg', 'Baixo consumo, fogareiros, trailers', 'Recarga'),
('Botijão P5 — CASCO VAZIO', 1, '5kg — Venda do casco vazio', 50.00, 'unidade', 'GLP002-CV', 'casco_vazio', '5 kg', 'Baixo consumo, fogareiros, trailers', 'Venda casco'),
('Botijão P45 — CASCO CHEIO', 1, '45kg — Restaurantes, indústrias, condomínios', 470.00, 'unidade', 'GLP003-CH', 'casco_cheio', '45 kg', 'Restaurantes, indústrias, condomínios', 'Recarga'),
('Botijão P45 — CASCO VAZIO', 1, '45kg — Venda do casco vazio', 215.00, 'unidade', 'GLP003-CV', 'casco_vazio', '45 kg', 'Restaurantes, indústrias, condomínios', 'Venda casco'),

('Galão 20L — CHEIO (sem gás)', 2, 'Safira, Cristal, Fontana Oro — Troca', 20.00, 'unidade', 'AGU001-CH', 'galao_cheio', '20 L', 'Uso geral', 'Troca'),
('Galão 20L — VAZIO', 2, 'Casco vazio — Safira, Cristal, Fontana Oro', 25.00, 'unidade', 'AGU001-GV', 'galao_vazio', '20 L', 'Uso geral', 'Venda casco'),
('Garrafão 5L', 2, 'Safira, Cristal — Venda avulsa', 10.00, 'unidade', 'AGU002', 'avulso', '5 L', 'Uso pessoal', 'Venda avulsa'),
('Garrafa PET 2L', 2, 'Safira, Cristal — Venda avulsa', 5.50, 'unidade', 'AGU003-2L', 'avulso', '2 L', 'Uso pessoal', 'Venda avulsa'),
('Garrafa PET 1L', 2, 'Safira, Cristal — Venda avulsa', 4.00, 'unidade', 'AGU003-1L', 'avulso', '1 L', 'Uso pessoal', 'Venda avulsa'),
('Garrafa PET 500ml', 2, 'Safira, Cristal — Venda avulsa', 2.75, 'unidade', 'AGU003-500', 'avulso', '500 ml', 'Uso pessoal', 'Venda avulsa'),

('Regulador de pressão', 3, 'Baixa pressão 2,8 kPa — NBR', 25.00, 'unidade', 'ACE001', 'equipamento', '2,8 kPa', 'Controle saída do gás', 'Venda'),
('Mangueira para gás', 3, 'PVC c/tarja amarela — Inmetro', 32.50, 'unidade', 'ACE002', 'equipamento', 'Inmetro', 'Conexão regulador-fogão', 'Venda'),
('Abraçadeiras metálicas', 3, 'Aço inox c/parafuso', 10.00, 'unidade', 'ACE003', 'equipamento', 'Aço inox', 'Fixação mangueira', 'Venda'),
('Bebedouro elétrico 20L', 3, 'Para galão 20L', 250.00, 'unidade', 'ACE005', 'equipamento', '20 L', 'Venda/aluguel/comodato', 'Venda/aluguel'),
('Suporte para galão — PLÁSTICO', 3, 'Universal', 22.50, 'unidade', 'ACE006-P', 'equipamento', 'Universal', 'Elevação/estabilidade', 'Venda'),
('Suporte para galão — MADEIRA', 3, 'Universal', 37.50, 'unidade', 'ACE006-M', 'equipamento', 'Universal', 'Elevação/estabilidade', 'Venda')
ON CONFLICT DO NOTHING;

-- Estoque de Casco
INSERT INTO estoque_casco (tipo_casco, quantidade_vazio, quantidade_cheio, quantidade_cliente, minimo, observacoes) VALUES
('P13', 25, 40, 150, 10, 'Botijão 13kg — mais vendido'),
('P5', 8, 12, 30, 5, 'Botijão 5kg — portátil'),
('P45', 3, 5, 20, 3, 'Botijão 45kg — comercial'),
('Galão 20L', 15, 30, 80, 10, 'Galão retornável água')
ON CONFLICT DO NOTHING;

-- Estoque de Venda
INSERT INTO estoque_venda (produto_id, quantidade, minimo)
SELECT id, 40, 10 FROM produtos WHERE codigo_produto = 'GLP001-CH'
UNION ALL SELECT id, 12, 5 FROM produtos WHERE codigo_produto = 'GLP002-CH'
UNION ALL SELECT id, 5, 3 FROM produtos WHERE codigo_produto = 'GLP003-CH'
UNION ALL SELECT id, 30, 10 FROM produtos WHERE codigo_produto = 'AGU001-CH'
UNION ALL SELECT id, 50, 15 FROM produtos WHERE codigo_produto = 'AGU002'
UNION ALL SELECT id, 80, 20 FROM produtos WHERE codigo_produto = 'AGU003-2L'
UNION ALL SELECT id, 100, 30 FROM produtos WHERE codigo_produto = 'AGU003-1L'
UNION ALL SELECT id, 200, 50 FROM produtos WHERE codigo_produto = 'AGU003-500'
UNION ALL SELECT id, 10, 5 FROM produtos WHERE codigo_produto = 'ACE001'
UNION ALL SELECT id, 15, 5 FROM produtos WHERE codigo_produto = 'ACE002'
UNION ALL SELECT id, 30, 10 FROM produtos WHERE codigo_produto = 'ACE003'
UNION ALL SELECT id, 5, 2 FROM produtos WHERE codigo_produto = 'ACE005'
UNION ALL SELECT id, 20, 5 FROM produtos WHERE codigo_produto = 'ACE006-P'
ON CONFLICT DO NOTHING;

-- Usuários iniciais (senha: Do040487)
-- Apenas o usuário DO (Dono) é criado inicialmente
INSERT INTO usuarios (nome, perfil_id, perfil, telefone, email, senha) VALUES
('Rafael Amaro (Dono)', 1, 'DO', '+5544999999999', 'rafaelamaro@email.com', '$2b$12$NbeBaaHITuBnmk3uPpLrnea5z6DnR5EhpluEPi5TBlealwKtlRPgC')
ON CONFLICT DO NOTHING;


-- ============================================
-- VIEWS
-- ============================================

CREATE OR REPLACE VIEW vw_resumo_estoque AS
SELECT
    'VENDA' as tipo_estoque,
    p.nome as produto,
    ev.quantidade,
    ev.minimo,
    CASE WHEN ev.quantidade <= ev.minimo THEN 'BAIXO' ELSE 'OK' END as status
FROM estoque_venda ev
JOIN produtos p ON p.id = ev.produto_id

UNION ALL

SELECT
    'CASCO' as tipo_estoque,
    ec.tipo_casco as produto,
    ec.quantidade_vazio as quantidade,
    ec.minimo,
    CASE WHEN ec.quantidade_vazio <= ec.minimo THEN 'BAIXO' ELSE 'OK' END as status
FROM estoque_casco ec;

CREATE OR REPLACE VIEW vw_pedidos_dia AS
SELECT
    p.numero_pedido,
    c.nome as cliente,
    c.telefone,
    c.endereco,
    c.bairro,
    c.zona,
    p.status,
    p.total,
    p.forma_pagamento,
    p.pago,
    u.nome as entregador,
    p.criado_em
FROM pedidos p
JOIN clientes c ON c.id = p.cliente_id
LEFT JOIN usuarios u ON u.id = p.entregador_id
WHERE p.criado_em::date = CURRENT_DATE
ORDER BY p.criado_em DESC;
