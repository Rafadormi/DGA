const pool = require('../config/database');

class OrderModel {
  static async findAll(limit = 100, offset = 0) {
    const query = `
      SELECT p.id, p.numero_pedido, p.cliente_id, c.nome as cliente_nome,
             p.status, p.forma_pagamento, p.total, p.observacoes,
             p.zona, p.criado_em, p.atualizado_em
      FROM pedidos p
      JOIN clientes c ON p.cliente_id = c.id
      ORDER BY p.criado_em DESC
      LIMIT $1 OFFSET $2
    `;
    const result = await pool.query(query, [limit, offset]);
    return result.rows;
  }

  static async findById(id) {
    const query = `
      SELECT p.id, p.numero_pedido, p.cliente_id, c.nome as cliente_nome,
             c.telefone as cliente_telefone, c.endereco as cliente_endereco,
             c.bairro as cliente_bairro, c.zona as cliente_zona,
             p.status, p.forma_pagamento, p.total, p.observacoes,
             p.zona, p.criado_em, p.atualizado_em
      FROM pedidos p
      JOIN clientes c ON p.cliente_id = c.id
      WHERE p.id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async findByStatus(status) {
    const query = `
      SELECT p.id, p.numero_pedido, p.cliente_id, c.nome as cliente_nome,
             p.status, p.forma_pagamento, p.total, p.observacoes,
             p.zona, p.criado_em, p.atualizado_em
      FROM pedidos p
      JOIN clientes c ON p.cliente_id = c.id
      WHERE p.status = ANY($1)
      ORDER BY p.criado_em ASC
    `;
    const result = await pool.query(query, [status]);
    return result.rows;
  }

  static async createWithItems(pedidoData, items) {
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');

      // Generate next order number
      const numQuery = `SELECT COALESCE(MAX(CAST(SUBSTRING(numero_pedido FROM 5) AS INTEGER)), 0) + 1 as next_num FROM pedidos`;
      const numResult = await client.query(numQuery);
      const nextNum = numResult.rows[0].next_num;
      const numeroPedido = `DAN-${String(nextNum).padStart(5, '0')}`;

      // Create order
      const pedidoQuery = `
        INSERT INTO pedidos (numero_pedido, cliente_id, status, forma_pagamento, total, observacoes, zona)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
      `;
      const pedidoResult = await client.query(pedidoQuery, [
        numeroPedido,
        pedidoData.cliente_id,
        pedidoData.status || 'NOVO',
        pedidoData.forma_pagamento,
        pedidoData.total,
        pedidoData.observacoes,
        pedidoData.zona
      ]);
      const pedido = pedidoResult.rows[0];

      // Create order items
      for (const item of items) {
        const itemQuery = `
          INSERT INTO pedido_itens (pedido_id, produto_id, quantidade, preco_unitario)
          VALUES ($1, $2, $3, $4)
        `;
        await client.query(itemQuery, [
          pedido.id,
          item.produto_id,
          item.quantidade,
          item.preco_unitario
        ]);
      }

      await client.query('COMMIT');
      return await this.findById(pedido.id);
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  static async updateStatus(id, status, observacoes = null) {
    const query = `
      UPDATE pedidos 
      SET status = $1, 
          observacoes = COALESCE($2, observacoes),
          atualizado_em = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;
    const result = await pool.query(query, [status, observacoes]);
    return result.rows[0];
  }

  static async getTodayOrders() {
    const query = `
      SELECT p.id, p.numero_pedido, p.cliente_id, c.nome as cliente_nome,
             p.status, p.forma_pagamento, p.total, p.zona, p.criado_em
      FROM pedidos p
      JOIN clientes c ON p.cliente_id = c.id
      WHERE DATE(p.criado_em) = CURRENT_DATE
      ORDER BY p.criado_em DESC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  static async getTodayRevenue() {
    const query = `
      SELECT COALESCE(SUM(total), 0) as total_revenue
      FROM pedidos
      WHERE DATE(p.criado_em) = CURRENT_DATE
    `;
    const result = await pool.query(query);
    return parseFloat(result.rows[0].total_revenue);
  }

  static async count() {
    const query = `SELECT COUNT(*) as total FROM pedidos`;
    const result = await pool.query(query);
    return parseInt(result.rows[0].total);
  }
}

module.exports = OrderModel;
