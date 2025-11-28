# Arquitectura de Autenticación - Wild Tour Colombia

## 📋 Resumen

Sistema de autenticación completo implementado con **Arquitectura Limpia** y **Patrones de Diseño** para una aplicación de turismo con dos tipos de usuarios: **Turistas** y **Prestadores de Servicios**.

## 🏗️ Arquitectura Limpia

La implementación sigue los principios de Clean Architecture dividida en 3 capas:

### 1. **Capa de Dominio** (`src/domain/`)
Contiene la lógica de negocio pura, independiente de frameworks.

#### Entidades (`entities/`)
- `User.ts`: Modelo de usuario del dominio
- `UserRole`: Enum con roles (TOURIST, PROVIDER)

#### Repositorios (`repositories/`)
- `AuthRepository.ts`: Interfaces que definen contratos para operaciones de autenticación
  - `IAuthRepository`: Interface principal
  - `LoginCredentials`, `RegisterData`, `AuthResponse`: DTOs del dominio

#### Casos de Uso (`usecases/`)
- `LoginUseCase.ts`: Lógica de inicio de sesión con validaciones
- `RegisterUseCase.ts`: Lógica de registro con validaciones
- `LogoutUseCase.ts`: Lógica de cierre de sesión

### 2. **Capa de Datos** (`src/data/`)
Implementa los detalles técnicos y comunicación externa.

#### Modelos (`models/`)
- `UserModel.ts`: Transformación entre DTOs de API y entidades de dominio
  - `fromDTO()`: API → Dominio
  - `toDTO()`: Dominio → API

#### Servicios (`services/`)
- `AuthService.ts`: Comunicación con el backend via Axios
  - `login()`, `register()`, `logout()`, `getCurrentUser()`, `refreshToken()`

#### Storage (`storage/`)
- `TokenStorage.ts`: Persistencia local con AsyncStorage
  - Guarda tokens JWT y datos de usuario

#### Repositorios (`repositories/`)
- `AuthRepositoryImpl.ts`: Implementación concreta de `IAuthRepository`
  - Orquesta servicios y storage
  - Manejo de errores

### 3. **Capa de Presentación** (`src/presentation/`)
UI y lógica de presentación.

#### Context (`context/`)
- `AuthContext.tsx`: Estado global de autenticación
  - Provider con React Context
  - Hook `useAuth()`
  - Inyección de dependencias

#### Screens (`screens/`)
- `LoginScreen.tsx`: Pantalla de inicio de sesión
- `RegisterScreen.tsx`: Pantalla de registro con selección de rol
- `TouristDashboard.tsx`: Dashboard para turistas
- `ProviderDashboard.tsx`: Dashboard para prestadores

#### Navigation (`navigation/`)
- `AuthNavigator.tsx`: Stack de autenticación (Login/Register)
- `AppNavigator.tsx`: Stack de la app autenticada
- `RootNavigator.tsx`: Navegador principal que cambia según estado de auth

## 🎯 Patrones de Diseño Implementados

### 1. **Repository Pattern**
Abstrae la fuente de datos mediante interfaces.
```typescript
// Interface en dominio
interface IAuthRepository {
  login(credentials: LoginCredentials): Promise<AuthResponse>;
}

// Implementación en data
class AuthRepositoryImpl implements IAuthRepository {
  constructor(private authService: AuthService) {}
  // ...
}
```

### 2. **Dependency Injection**
Inyección de dependencias manual para desacoplamiento.
```typescript
const authService = new AuthService();
const authRepository = new AuthRepositoryImpl(authService);
const loginUseCase = new LoginUseCase(authRepository);
```

### 3. **Use Case Pattern**
Encapsula lógica de negocio específica.
```typescript
class LoginUseCase {
  constructor(private authRepository: IAuthRepository) {}
  async execute(credentials: LoginCredentials): Promise<AuthResponse> {
    // Validaciones + lógica de negocio
  }
}
```

### 4. **Data Transfer Object (DTO)**
Separa modelos de API de entidades de dominio.
```typescript
// API DTO
interface UserDTO { first_name: string; }

// Dominio Entity
interface User { firstName: string; }

// Transformación
UserModel.fromDTO(dto) // → User
```

### 5. **Strategy Pattern**
Navegación diferente según rol de usuario.
```typescript
const initialRouteName =
  user?.role === UserRole.TOURIST
    ? 'TouristDashboard'
    : 'ProviderDashboard';
```

### 6. **Observer Pattern**
React Context para notificar cambios de autenticación.
```typescript
const { isAuthenticated, user, login, logout } = useAuth();
```

## 📁 Estructura de Carpetas

```
src/
├── domain/                    # Capa de Dominio
│   ├── entities/
│   │   ├── User.ts           # Entidad de Usuario
│   │   └── index.ts
│   ├── repositories/
│   │   ├── AuthRepository.ts # Interface del repositorio
│   │   └── index.ts
│   └── usecases/
│       ├── LoginUseCase.ts
│       ├── RegisterUseCase.ts
│       ├── LogoutUseCase.ts
│       └── index.ts
│
├── data/                      # Capa de Datos
│   ├── models/
│   │   ├── UserModel.ts      # Transformación DTO ↔ Entity
│   │   └── index.ts
│   ├── services/
│   │   ├── AuthService.ts    # Cliente API
│   │   └── index.ts
│   ├── storage/
│   │   ├── TokenStorage.ts   # AsyncStorage wrapper
│   │   └── index.ts
│   └── repositories/
│       ├── AuthRepositoryImpl.ts # Implementación
│       └── index.ts
│
└── presentation/              # Capa de Presentación
    ├── context/
    │   ├── AuthContext.tsx   # Estado global + DI
    │   └── index.ts
    ├── screens/
    │   ├── LoginScreen.tsx
    │   ├── RegisterScreen.tsx
    │   ├── TouristDashboard.tsx
    │   ├── ProviderDashboard.tsx
    │   └── index.ts
    └── navigation/
        ├── AuthNavigator.tsx
        ├── AppNavigator.tsx
        ├── RootNavigator.tsx
        └── index.ts
```

## 🔄 Flujo de Datos

### Login Flow
```
1. Usuario ingresa credenciales en LoginScreen
   ↓
2. LoginScreen llama a useAuth().login()
   ↓
3. AuthContext ejecuta LoginUseCase
   ↓
4. LoginUseCase valida y llama AuthRepository
   ↓
5. AuthRepositoryImpl llama AuthService
   ↓
6. AuthService hace petición HTTP
   ↓
7. Respuesta se transforma con UserModel
   ↓
8. Token y usuario se guardan en TokenStorage
   ↓
9. AuthContext actualiza estado
   ↓
10. RootNavigator detecta cambio y muestra AppNavigator
   ↓
11. AppNavigator redirige según rol del usuario
```

## 🎨 Características Implementadas

### ✅ Autenticación
- Login con email y contraseña
- Registro con selección de rol (Turista/Prestador)
- Validación de formularios
- Manejo de errores
- Persistencia de sesión con AsyncStorage
- Auto-login al abrir la app

### ✅ Dashboards por Rol
- **Turista**: Explorar destinos, ver reservas, favoritos
- **Prestador**: Gestionar servicios, ver estadísticas, reservas

### ✅ UI/UX
- Diseño basado en Wild Tour (colores café/dorado)
- Pantallas responsivas
- Loading states
- Error handling
- Navegación fluida

## 🔒 Seguridad

- Contraseñas con mínimo 6 caracteres
- Validación de email
- Tokens JWT en AsyncStorage
- Refresh token implementado
- Logout limpia storage local

## 🚀 Cómo Usar

### 1. Configurar API
Edita `src/config/api.ts`:
```typescript
export const API_BASE_URL = 'https://tu-api.com/api';
```

### 2. Iniciar App
```bash
npm start
```

### 3. Probar
- Abre la app en Expo Go
- Verás la pantalla de Login
- Navega a Registro
- Selecciona un rol (Turista/Prestador)
- Completa el formulario
- Verás el dashboard correspondiente

## 📦 Dependencias

- `@react-native-async-storage/async-storage`: Persistencia local
- `@react-navigation/native-stack`: Navegación
- `axios`: Cliente HTTP
- `react-native-safe-area-context`: SafeArea

## 🎯 Principios SOLID Aplicados

### Single Responsibility
Cada clase tiene una única responsabilidad:
- `LoginUseCase`: Solo maneja lógica de login
- `TokenStorage`: Solo maneja storage de tokens
- `AuthService`: Solo hace llamadas HTTP

### Open/Closed
Abierto a extensión, cerrado a modificación:
- Nuevos casos de uso sin modificar existentes
- Nuevos servicios implementando interfaces

### Liskov Substitution
Implementaciones intercambiables:
- `AuthRepositoryImpl` puede reemplazarse por `MockAuthRepository` para tests

### Interface Segregation
Interfaces específicas:
- `IAuthRepository` solo métodos de auth, no otros concerns

### Dependency Inversion
Dependencias hacia abstracciones:
- Use cases dependen de `IAuthRepository`, no de implementación concreta
- Facilita testing y mantenimiento

## 🧪 Testing (Preparado para)

La arquitectura facilita testing:

```typescript
// Mock del repositorio
class MockAuthRepository implements IAuthRepository {
  async login() { /* mock */ }
}

// Test del Use Case
const mockRepo = new MockAuthRepository();
const useCase = new LoginUseCase(mockRepo);
// Test sin dependencias externas
```

## 📝 Notas Importantes

1. **API Backend**: Necesitas un backend que implemente los endpoints:
   - `POST /auth/login`
   - `POST /auth/register`
   - `POST /auth/logout`
   - `GET /auth/me`
   - `POST /auth/refresh`

2. **Tokens**: El sistema espera JWT en el formato:
   ```json
   {
     "user": { ...userDTO },
     "token": "jwt-token-here"
   }
   ```

3. **Roles**: Los roles deben coincidir:
   - Backend: "turista" | "prestador"
   - Frontend: `UserRole.TOURIST` | `UserRole.PROVIDER`

## 🎨 Diseño Visual

Basado en Wild Tour Colombia:
- Color primario: `#A0785D` (café)
- Color secundario: `#D4A574` (dorado)
- Inputs oscuros: `#3C3C3C`
- Fondo claro: `#F5F5F5`

## 📚 Recursos

- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Repository Pattern](https://martinfowler.com/eaaCatalog/repository.html)
- [React Navigation](https://reactnavigation.org/)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)
