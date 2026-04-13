import api from './api';

export type OrderStatus = 'NOVO' | 'EM_SEPARACAO' | 'SAIU_ENTREGA' | 'ENTREGUE' | 'PROBLEMA';
export type PaymentMethod = 'PIX' | 'DINHEIRO' | 'MAQUININHA';

export interface OrderItem {
  id: number;
  produto_id: number;
  quantidade: number;
  preco_unitario: number;
}

export interface Order {
  id: number;
  numero_pedido: string;
  cliente_id: number;
  cliente_nome: string;
  status: OrderStatus;
  forma_pagamento: PaymentMethod;
  total: number;
  observacoes?: string;
  zona?: string;
  criado_em: string;
  atualizado_em: string;
}

export interface CreateOrderRequest {
  cliente_id: number;
  items: {
    produto_id: number;
    quantidade: number;
    preco_unitario: number;
  }[];
  forma_pagamento: PaymentMethod;
  observacoes?: string;
  zona?: string;
}

export const OrderService = {
  async findAll(limit = 100, offset = 0, status?: string): Promise<Order[]> {
    const url = status 
      ? `/pedidos?limit=${limit}&offset=${offset}&status=${status}`
      : `/pedidos?limit=${limit}&offset=${offset}`;
    const response = await api.get(url);
    return response.data;
  },

  async findById(id: number): Promise<Order> {
    const response = await api.get(`/pedidos/${id}`);
    return response.data;
  },

  async create(data: CreateOrderRequest): Promise<Order> {
    const response = await api.post('/pedidos', data);
    return response.data;
  },

  async updateStatus(id: number, status: OrderStatus, observacoes?: string): Promise<Order> {
    const response = await api.patch(`/pedidos/${id}/status`, { status, observacoes });
    return response.data;
  },

  async getTodayOrders(): Promise<Order[]> {
    const response = await api.get('/pedidos/today');
    return response.data;
  },

  async getTodayRevenue(): Promise<{ total_revenue: number }> {
    const response = await api.get('/pedidos/today/revenue');
    return response.data;
  },

  async count(): Promise<{ total: number }> {
    const response = await api.get('/pedidos/count');
    return response.data;
  },
};
