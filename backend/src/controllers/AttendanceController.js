const AttendanceModel = require('../models/AttendanceModel');

class AttendanceController {
  async getFila(req, res) {
    try {
      const fila = await AttendanceModel.getFilaAtendimento();
      return res.json(fila);
    } catch (error) {
      console.error('Erro ao buscar fila de atendimento:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async assumeMessage(req, res) {
    try {
      const { messageId } = req.params;
      const usuario_id = req.usuarioId;

      const message = await AttendanceModel.assumeMessage(messageId, usuario_id);

      if (!message) {
        return res.status(404).json({ error: 'Mensagem não encontrada' });
      }

      return res.json(message);
    } catch (error) {
      console.error('Erro ao assumir mensagem:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async finishMessage(req, res) {
    try {
      const { messageId } = req.params;

      const message = await AttendanceModel.finishMessage(messageId);

      if (!message) {
        return res.status(404).json({ error: 'Mensagem não encontrada' });
      }

      return res.json(message);
    } catch (error) {
      console.error('Erro ao finalizar mensagem:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async getWaitingMessages(req, res) {
    try {
      const messages = await AttendanceModel.getWaitingMessages();
      return res.json(messages);
    } catch (error) {
      console.error('Erro ao buscar mensagens aguardando:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }

  async getMetrics(req, res) {
    try {
      const [waitingCount, avgResponseTime] = await Promise.all([
        AttendanceModel.countWaiting(),
        AttendanceModel.getAvgResponseTime()
      ]);

      return res.json({
        waiting_messages: waitingCount,
        avg_response_time_minutes: Math.round(avgResponseTime * 100) / 100
      });
    } catch (error) {
      console.error('Erro ao buscar métricas de atendimento:', error);
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  }
}

module.exports = new AttendanceController();
