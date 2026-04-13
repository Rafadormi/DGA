const pool = require('../config/database');

class CustomerModel {
  static async findAll(limit = 100, offset = 0) {
    const query = `
      SELECT id, nome, telefone, endereco, bairro, zona, 
             complemento, ativo, criado_em
      FROM clientes
      WHERE ativo = true
      ORDER BY nome ASC
      LIMIT $1 OFFSET $2
    `;
    const result = await pool.query(query, [limit, offset]);
    return result.rows;
  }

  static async findById(id) {
    const query = `
      SELECT id, nome, telefone, endereco, bairro, zona,
             complemento, ativo, criado_em
      FROM clientes
      WHERE id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async findByPhone(phone) {
    const query = `
      SELECT id, nome, telefone, endereco, bairro, zona,
             complemento, ativo, criado_em
      FROM clientes
      WHERE telefone = $1 AND ativo = true
    `;
    const result = await pool.query(query, [phone]);
    return result.rows[0];
  }

  static async create(data) {
    const { nome, telefone, endereco, bairro, zona, complemento } = data;
    const query = `
      INSERT INTO clientes (nome, telefone, endereco, bairro, zona, complemento)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, nome, telefone, endereco, bairro, zona, complemento, ativo, criado_em
    `;
    const result = await pool.query(query, [nome, telefone, endereco, bairro, zona, complemento]);
    return result.rows[0];
  }

  static async update(id, data) {
    const { nome, telefone, endereco, bairro, zona, complemento } = data;
    const query = `
      UPDATE clientes 
      SET nome = $2, telefone = $3, endereco = $4, bairro = $5, zona = $6, complemento = $7
      WHERE id = $1
      RETURNING id, nome, telefone, endereco, bairro, zona, complemento, ativo, criado_em
    `;
    const result = await pool.query(query, [id, nome, telefone, endereco, bairro, zona, complemento]);
    return result.rows[0];
  }

  static async delete(id) {
    const query = `
      UPDATE clientes 
      SET ativo = false 
      WHERE id = $1
      RETURNING id
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async count() {
    const query = `SELECT COUNT(*) as total FROM clientes WHERE ativo = true`;
    const result = await pool.query(query);
    return parseInt(result.rows[0].total);
  }
}

module.exports = CustomerModel;
