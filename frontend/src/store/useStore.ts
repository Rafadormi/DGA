import { create } from 'zustand';
import { AuthService, type Usuario } from '../services/auth.service';
import { OrderService, type Order, type OrderStatus, type PaymentMethod } from '../services/order.service';
import { AttendanceService, type Message } from '../services/attendance.service';
import { CustomerService, type Customer } from '../services/customer.service';
import { InventoryService } from '../services/inventory.service';

export type Profile = 'DO' | 'AT' | 'SP' | 'EN';

export interface CustomerLocal {
  id: string;
  name: string;
  phone: string;
  zone: string;
  address: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface OrderLocal {
  id: string;
  customerId: string;
  customerName: string;
  items: OrderItem[];
  total: number;
  status: 'NOVO' | 'EM_SEPARACAO' | 'SAIU_ENTREGA' | 'ENTREGUE' | 'PROBLEMA';
  paymentMethod: 'PIX' | 'DINHEIRO' | 'MAQUININHA';
  createdAt: string;
  zone: string;
}

export interface MessageLocal {
  id: string;
  customerId: string;
  customerName: string;
  lastMessage: string;
  timeInQueue: number;
  channel: 'whatsapp' | 'instagram' | 'facebook';
  status: 'waiting' | 'in_progress';
}

interface AppState {
  // Auth
  usuario: Usuario | null;
  profile: Profile;
  isAuthenticated: boolean;
  setUsuario: (usuario: Usuario | null) => void;
  setProfile: (profile: Profile) => void;
  login: (telefone: string, senha: string) => Promise<void>;
  logout: () => void;

  // Data
  customers: Customer[];
  orders: Order[];
  messages: Message[];
  loading: boolean;
  error: string | null;

  // Actions
  fetchOrders: () => Promise<void>;
  fetchMessages: () => Promise<void>;
  fetchCustomers: () => Promise<void>;
  updateOrderStatus: (orderId: number, status: OrderStatus) => Promise<void>;
  assumeMessage: (messageId: number) => Promise<void>;
  setError: (error: string | null) => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Auth state
  usuario: null,
  profile: 'DO',
  isAuthenticated: AuthService.isAuthenticated(),

  setUsuario: (usuario) => set({ usuario }),
  setProfile: (profile) => set({ profile }),

  login: async (telefone, senha) => {
    try {
      set({ loading: true, error: null });
      const response = await AuthService.login({ telefone, senha });
      
      AuthService.saveTokens(response.accessToken, response.refreshToken);
      
      set({
        usuario: response.usuario,
        profile: response.usuario.perfil_nome as Profile,
        isAuthenticated: true,
        loading: false,
      });
    } catch (error: any) {
      set({
        error: error.response?.data?.error || 'Erro ao fazer login',
        loading: false,
      });
      throw error;
    }
  },

  logout: () => {
    AuthService.clearTokens();
    set({
      usuario: null,
      profile: 'DO',
      isAuthenticated: false,
      orders: [],
      messages: [],
      customers: [],
    });
  },

  // Data state
  customers: [],
  orders: [],
  messages: [],
  loading: false,
  error: null,

  fetchOrders: async () => {
    try {
      set({ loading: true, error: null });
      const orders = await OrderService.findAll();
      set({ orders, loading: false });
    } catch (error: any) {
      set({ error: 'Erro ao buscar pedidos', loading: false });
    }
  },

  fetchMessages: async () => {
    try {
      set({ loading: true, error: null });
      const messages = await AttendanceService.getFila();
      set({ messages, loading: false });
    } catch (error: any) {
      set({ error: 'Erro ao buscar mensagens', loading: false });
    }
  },

  fetchCustomers: async () => {
    try {
      set({ loading: true, error: null });
      const customers = await CustomerService.findAll();
      set({ customers, loading: false });
    } catch (error: any) {
      set({ error: 'Erro ao buscar clientes', loading: false });
    }
  },

  updateOrderStatus: async (orderId, status) => {
    try {
      const order = await OrderService.updateStatus(orderId, status);
      set((state) => ({
        orders: state.orders.map((o) => (o.id === orderId ? order : o)),
      }));
    } catch (error: any) {
      set({ error: 'Erro ao atualizar status do pedido' });
      throw error;
    }
  },

  assumeMessage: async (messageId) => {
    try {
      const message = await AttendanceService.assumeMessage(messageId);
      set((state) => ({
        messages: state.messages.map((m) => (m.id === messageId ? message : m)),
      }));
    } catch (error: any) {
      set({ error: 'Erro ao assumir mensagem' });
      throw error;
    }
  },

  setError: (error) => set({ error }),
}));
