import api from './api';

export interface EstoqueVenda {
  id: number;
  produto_id: number;
  produto_nome: string;
  categoria_id: number;
  categoria_nome: string;
  quantidade_disponivel: number;
  quantidade_reservado: number;
  estoque_minimo: number;
  preco_venda: number;
}

export interface EstoqueCasco {
  id: number;
  tipo_casco: string;
  quantidade: number;
  localizacao: string;
}

export const InventoryService = {
  async getEstoqueVenda(): Promise<EstoqueVenda[]> {
    const response = await api.get('/estoque/venda');
    return response.data;
  },

  async getLowStock(): Promise<EstoqueVenda[]> {
    const response = await api.get('/estoque/venda/low-stock');
    return response.data;
  },

  async getEstoqueCasco(): Promise<EstoqueCasco[]> {
    const response = await api.get('/estoque/casco');
    return response.data;
  },

  async getResumoEstoque(): Promise<any[]> {
    const response = await api.get('/estoque/resumo');
    return response.data;
  },

  async updateEstoqueVenda(produto_id: number, data: {
    quantidade_disponivel: number;
    quantidade_reservado: number;
  }): Promise<EstoqueVenda> {
    const response = await api.put(`/estoque/venda/${produto_id}`, data);
    return response.data;
  },
};
