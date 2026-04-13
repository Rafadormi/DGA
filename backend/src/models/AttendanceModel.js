const pool = require('../config/database');

class AttendanceModel {
  // Fila de mensagens WhatsApp/Instagram/Facebook
  static async getFilaAtendimento() {
    const query = `
      SELECT m.id, m.cliente_id, c.nome as cliente_nome, 
             m.ultimo_conteudo, m.data_hora, m.status,
             m.canal, m.aguardando_desde,
             EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - m.data_hora))/60 as minutos_fila
      FROM mensagens m
      JOIN clientes c ON m.cliente_id = c.id
      WHERE m.status IN ('aguardando', 'em_atendimento')
      ORDER BY m.data_hora ASC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  static async assumeMessage(messageId, usuario_id) {
    const query = `
      UPDATE mensagens 
      SET status = 'em_atendimento',
          atendente_id = $2,
          assumido_em = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;
    const result = await pool.query(query, [messageId, usuario_id]);
    return result.rows[0];
  }

  static async finishMessage(messageId) {
    const query = `
      UPDATE mensagens 
      SET status = 'finalizado',
          finalizado_em = CURRENT_TIMESTAMP
      WHERE id = $1
      RETURNING *
    `;
    const result = await pool.query(query, [messageId]);
    return result.rows[0];
  }

  static async getWaitingMessages() {
    const query = `
      SELECT m.id, m.cliente_id, c.nome as cliente_nome,
             m.ultimo_conteudo, m.data_hora, m.canal,
             EXTRACT(EPOCH FROM (CURRENT_TIMESTAMP - m.data_hora))/60 as minutos_fila
      FROM mensagens m
      JOIN clientes c ON m.cliente_id = c.id
      WHERE m.status = 'aguardando'
      ORDER BY m.data_hora ASC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  static async countWaiting() {
    const query = `SELECT COUNT(*) as total FROM mensagens WHERE status = 'aguardando'`;
    const result = await pool.query(query);
    return parseInt(result.rows[0].total);
  }

  static async getAvgResponseTime() {
    const query = `
      SELECT AVG(EXTRACT(EPOCH FROM (assumido_em - data_hora))/60) as avg_minutes
      FROM mensagens
      WHERE assumido_em IS NOT NULL
        AND data_hora >= CURRENT_DATE
    `;
    const result = await pool.query(query);
    return parseFloat(result.rows[0].avg_minutes) || 0;
  }
}

module.exports = AttendanceModel;
