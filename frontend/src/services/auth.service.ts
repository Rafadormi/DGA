import api from './api';

export interface LoginRequest {
  telefone: string;
  senha: string;
}

export interface Usuario {
  id: number;
  nome: string;
  telefone: string;
  perfil_id: number;
  perfil_nome: string;
  nivel: number;
}

export interface LoginResponse {
  usuario: Usuario;
  accessToken: string;
  refreshToken: string;
}

export const AuthService = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  async refresh(refreshToken: string): Promise<{ accessToken: string }> {
    const response = await api.post('/auth/refresh', { refreshToken });
    return response.data;
  },

  async getMe(): Promise<Usuario> {
    const response = await api.get('/auth/me');
    return response.data;
  },

  saveTokens(accessToken: string, refreshToken: string) {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  },

  getAccessToken() {
    return localStorage.getItem('accessToken');
  },

  getRefreshToken() {
    return localStorage.getItem('refreshToken');
  },

  clearTokens() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },

  isAuthenticated() {
    return !!this.getAccessToken();
  },
};
