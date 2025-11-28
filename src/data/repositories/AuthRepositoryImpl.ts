import {
  IAuthRepository,
  LoginCredentials,
  RegisterData,
  AuthResponse,
} from '../../domain/repositories';
import { User } from '../../domain/entities';
import { AuthService } from '../services';
import { UserModel } from '../models';
import { TokenStorage } from '../storage';

export class AuthRepositoryImpl implements IAuthRepository {
  constructor(private authService: AuthService) {}

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await this.authService.login(credentials);
      const user = UserModel.fromDTO(response.user);

      // Guardar token y usuario en storage
      await TokenStorage.saveToken(response.token);
      await TokenStorage.saveUser(JSON.stringify(response.user));

      return {
        user,
        token: response.token,
      };
    } catch (error: any) {
      if (error.response?.status === 401) {
        throw new Error('Credenciales inválidas');
      }
      throw new Error('Error al iniciar sesión. Intente nuevamente.');
    }
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      const registerRequest = {
        username: data.username,
        email: data.email,
        password: data.password,
        first_name: data.firstName,
        last_name: data.lastName,
        document_id: data.documentId,
        phone: data.phone,
        role: data.role,
        provider_type: data.providerType,
      };

      const response = await this.authService.register(registerRequest);
      const user = UserModel.fromDTO(response.user);

      // Guardar token y usuario en storage
      await TokenStorage.saveToken(response.token);
      await TokenStorage.saveUser(JSON.stringify(response.user));

      return {
        user,
        token: response.token,
      };
    } catch (error: any) {
      if (error.response?.status === 409) {
        throw new Error('El email o nombre de usuario ya existe');
      }
      throw new Error('Error al registrarse. Intente nuevamente.');
    }
  }

  async logout(): Promise<void> {
    try {
      const token = await TokenStorage.getToken();
      if (token) {
        await this.authService.logout(token);
      }
    } catch (error) {
      // Continuar con logout local aunque falle el servidor
    } finally {
      await TokenStorage.clear();
    }
  }

  async getCurrentUser(): Promise<User | null> {
    try {
      const token = await TokenStorage.getToken();
      if (!token) {
        return null;
      }

      const userDTO = await this.authService.getCurrentUser(token);
      return UserModel.fromDTO(userDTO);
    } catch (error) {
      await TokenStorage.clear();
      return null;
    }
  }

  async refreshToken(): Promise<string> {
    const token = await TokenStorage.getToken();
    if (!token) {
      throw new Error('No token available');
    }

    const newToken = await this.authService.refreshToken(token);
    await TokenStorage.saveToken(newToken);
    return newToken;
  }
}
