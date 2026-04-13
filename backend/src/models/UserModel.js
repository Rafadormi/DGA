const pool = require('../config/database');

class UserModel {
  static async findByPhone(phone) {
    const query = `
      SELECT u.*, p.nome as perfil_nome, p.nivel 
      FROM usuarios u 
      JOIN perfis p ON u.perfil_id = p.id 
      WHERE u.telefone = $1
    `;
    const result = await pool.query(query, [phone]);
    return result.rows[0];
  }

  static async findById(id) {
    const query = `
      SELECT u.id, u.nome, u.telefone, u.perfil_id, u.ativo,
             p.nome as perfil_nome, p.nivel
      FROM usuarios u
      JOIN perfis p ON u.perfil_id = p.id
      WHERE u.id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0];
  }

  static async create({ nome, telefone, perfil_id, senha_hash }) {
    const query = `
      INSERT INTO usuarios (nome, telefone, perfil_id, senha)
      VALUES ($1, $2, $3, $4)
      RETURNING id, nome, telefone, perfil_id, ativo
    `;
    const result = await pool.query(query, [nome, telefone, perfil_id, senha_hash]);
    return result.rows[0];
  }

  static async updatePerfil_acesso(id, ultimo_acesso) {
    const query = `
      UPDATE usuarios 
      SET ultimo_acesso = $1 
      WHERE id = $2
    `;
    await pool.query(query, [ultimo_acesso, id]);
  }
}

module.exports = UserModel;
