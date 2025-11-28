import { IAuthRepository, RegisterData, AuthResponse } from '../repositories';
import { UserRole } from '../entities';

export class RegisterUseCase {
  constructor(private authRepository: IAuthRepository) {}

  async execute(data: RegisterData): Promise<AuthResponse> {
    // Validaciones
    if (!data.email || !data.password || !data.username) {
      throw new Error('Todos los campos son requeridos');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      throw new Error('Email inválido');
    }

    if (data.password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres');
    }

    if (data.username.length < 3) {
      throw new Error('El nombre de usuario debe tener al menos 3 caracteres');
    }

    if (!data.firstName || !data.lastName) {
      throw new Error('Nombre y apellidos son requeridos');
    }

    if (!data.documentId) {
      throw new Error('Documento de identidad es requerido');
    }

    if (!data.phone) {
      throw new Error('Teléfono es requerido');
    }

    if (!data.role) {
      throw new Error('Debe seleccionar un tipo de cuenta');
    }

    // Validar tipo de prestador si el rol es PROVIDER
    if (data.role === UserRole.PROVIDER && !data.providerType) {
      throw new Error('Debe seleccionar el tipo de prestador');
    }

    return await this.authRepository.register(data);
  }
}
