const pool = require('../config/database');

class InventoryModel {
  // Estoque de Venda (produtos para revenda)
  static async getEstoqueVenda() {
    const query = `
      SELECT ev.id, ev.produto_id, p.nome as produto_nome, p.categoria_id,
             c.nome as categoria_nome, ev.quantidade_disponivel, 
             ev.quantidade_reservado, ev.estoque_minimo, ev.preco_venda
      FROM estoque_venda ev
      JOIN produtos p ON ev.produto_id = p.id
      LEFT JOIN categorias c ON p.categoria_id = c.id
      ORDER BY c.nome, p.nome
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  static async updateEstoqueVenda(produto_id, quantidade_disponivel, quantidade_reservado) {
    const query = `
      UPDATE estoque_venda 
      SET quantidade_disponivel = $2, 
          quantidade_reservado = $3,
          atualizado_em = CURRENT_TIMESTAMP
      WHERE produto_id = $1
      RETURNING *
    `;
    const result = await pool.query(query, [produto_id, quantidade_disponivel, quantidade_reservado]);
    return result.rows[0];
  }

  static async getLowStock() {
    const query = `
      SELECT ev.id, ev.produto_id, p.nome as produto_nome, 
             ev.quantidade_disponivel, ev.estoque_minimo
      FROM estoque_venda ev
      JOIN produtos p ON ev.produto_id = p.id
      WHERE ev.quantidade_disponivel <= ev.estoque_minimo
      ORDER BY ev.quantidade_disponivel ASC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  // Estoque de Casco (recipientes vazios)
  static async getEstoqueCasco() {
    const query = `
      SELECT ec.id, ec.tipo_casco, ec.quantidade, ec.localizacao
      FROM estoque_casco ec
      ORDER BY ec.tipo_casco, ec.localizacao
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  static async updateEstoqueCasco(tipo_casco, localizacao, quantidade) {
    const query = `
      UPDATE estoque_casco 
      SET quantidade = $3,
          atualizado_em = CURRENT_TIMESTAMP
      WHERE tipo_casco = $1 AND localizacao = $2
      RETURNING *
    `;
    const result = await pool.query(query, [tipo_casco, localizacao, quantidade]);
    return result.rows[0];
  }

  static async getResumoEstoque() {
    const query = `SELECT * FROM vw_resumo_estoque`;
    const result = await pool.query(query);
    return result.rows;
  }
}

module.exports = InventoryModel;
