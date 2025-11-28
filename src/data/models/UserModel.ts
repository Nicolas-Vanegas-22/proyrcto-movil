import { User, UserRole, ProviderType } from '../../domain/entities';

export interface UserDTO {
  id: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  document_id: string;
  phone: string;
  role: string;
  provider_type?: string;
  created_at: string;
}

export class UserModel {
  static fromDTO(dto: UserDTO): User {
    return {
      id: dto.id,
      username: dto.username,
      email: dto.email,
      firstName: dto.first_name,
      lastName: dto.last_name,
      documentId: dto.document_id,
      phone: dto.phone,
      role: dto.role as UserRole,
      providerType: dto.provider_type as ProviderType | undefined,
      createdAt: new Date(dto.created_at),
    };
  }

  static toDTO(user: User): UserDTO {
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      first_name: user.firstName,
      last_name: user.lastName,
      document_id: user.documentId,
      phone: user.phone,
      role: user.role,
      provider_type: user.providerType,
      created_at: user.createdAt.toISOString(),
    };
  }
}
