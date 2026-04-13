import api from './api';

export interface Message {
  id: number;
  cliente_id: number;
  cliente_nome: string;
  ultimo_conteudo: string;
  data_hora: string;
  status: 'aguardando' | 'em_atendimento' | 'finalizado';
  canal: 'whatsapp' | 'instagram' | 'facebook';
  minutos_fila: number;
}

export const AttendanceService = {
  async getFila(): Promise<Message[]> {
    const response = await api.get('/atendimento/fila');
    return response.data;
  },

  async getWaitingMessages(): Promise<Message[]> {
    const response = await api.get('/atendimento/waiting');
    return response.data;
  },

  async assumeMessage(messageId: number): Promise<Message> {
    const response = await api.post(`/atendimento/${messageId}/assume`);
    return response.data;
  },

  async finishMessage(messageId: number): Promise<Message> {
    const response = await api.post(`/atendimento/${messageId}/finish`);
    return response.data;
  },

  async getMetrics(): Promise<{ 
    waiting_messages: number; 
    avg_response_time_minutes: number;
  }> {
    const response = await api.get('/atendimento/metrics');
    return response.data;
  },
};
