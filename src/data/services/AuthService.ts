import axios from 'axios';
import { API_BASE_URL } from '@config/api';
import { UserDTO } from '../models';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  document_id: string;
  phone: string;
  role: string;
  provider_type?: string;
}

export interface AuthResponseDTO {
  user: UserDTO;
  token: string;
}

export class AuthService {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async login(credentials: LoginRequest): Promise<AuthResponseDTO> {
    const response = await axios.post<AuthResponseDTO>(
      `${this.baseURL}/auth/login`,
      credentials
    );
    return response.data;
  }

  async register(data: RegisterRequest): Promise<AuthResponseDTO> {
    const response = await axios.post<AuthResponseDTO>(
      `${this.baseURL}/auth/register`,
      data
    );
    return response.data;
  }

  async logout(token: string): Promise<void> {
    await axios.post(
      `${this.baseURL}/auth/logout`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  }

  async getCurrentUser(token: string): Promise<UserDTO> {
    const response = await axios.get<UserDTO>(`${this.baseURL}/auth/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  }

  async refreshToken(token: string): Promise<string> {
    const response = await axios.post<{ token: string }>(
      `${this.baseURL}/auth/refresh`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data.token;
  }
}
