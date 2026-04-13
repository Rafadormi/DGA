import api from './api';

export interface Customer {
  id: number;
  nome: string;
  telefone: string;
  endereco?: string;
  bairro?: string;
  zona?: string;
  complemento?: string;
  ativo: boolean;
  criado_em: string;
}

export const CustomerService = {
  async findAll(limit = 100, offset = 0): Promise<Customer[]> {
    const response = await api.get(`/clientes?limit=${limit}&offset=${offset}`);
    return response.data;
  },

  async findById(id: number): Promise<Customer> {
    const response = await api.get(`/clientes/${id}`);
    return response.data;
  },

  async findByPhone(phone: string): Promise<Customer> {
    const response = await api.get(`/clientes/phone/${phone}`);
    return response.data;
  },

  async create(data: Partial<Customer>): Promise<Customer> {
    const response = await api.post('/clientes', data);
    return response.data;
  },

  async update(id: number, data: Partial<Customer>): Promise<Customer> {
    const response = await api.put(`/clientes/${id}`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/clientes/${id}`);
  },

  async count(): Promise<{ total: number }> {
    const response = await api.get('/clientes/count');
    return response.data;
  },
};
