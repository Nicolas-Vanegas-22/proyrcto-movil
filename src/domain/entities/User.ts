export enum UserRole {
  TOURIST = 'turista',
  PROVIDER = 'prestador',
}

export enum ProviderType {
  ACCOMMODATION = 'Alojamiento',
  FOOD_SERVICE = 'Servicio de Alimentos y Bebidas',
  TOUR_OPERATOR = 'Operador de Turismo de Aventura',
  TRANSPORT = 'Transporte Turístico',
  TRAVEL_AGENCY = 'Agencia de Viajes',
  TOURIST_GUIDE = 'Guía de Turismo',
  CULTURAL_GUIDE = 'Guía de Turismo Cultural',
  NATURE_GUIDE = 'Guía de Turismo de Naturaleza',
  OTHER = 'Otro',
}

export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  documentId: string;
  phone: string;
  role: UserRole;
  providerType?: ProviderType; // Solo para prestadores
  createdAt: Date;
}
