# Proyecto Móvil React Native

Estructura base completa para un proyecto de React Native con Expo, navegación, componentes reutilizables y buenas prácticas.

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn
- Expo CLI: `npm install -g expo-cli`
- Simulador de iOS o Android (o dispositivo físico)

## 🚀 Instalación

1. Clonar o descargar el proyecto
2. Instalar dependencias:
   ```bash
   npm install
   # o
   yarn install
   ```

3. Crear archivo `.env` basado en `.env.example`:
   ```bash
   cp .env.example .env
   ```

## 📁 Estructura del Proyecto

```
proyrcto movil/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Loading.tsx
│   │   ├── Error.tsx
│   │   └── index.ts
│   ├── screens/             # Pantallas principales
│   │   ├── HomeScreen.tsx
│   │   ├── DetailsScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   └── index.ts
│   ├── navigation/          # Configuración de navegación
│   │   ├── RootNavigator.tsx
│   │   └── index.ts
│   ├── config/              # Archivos de configuración
│   │   ├── api.ts           # Configuración de axios
│   │   └── theme.ts         # Temas y estilos
│   ├── hooks/               # Custom hooks
│   │   ├── useLoading.ts
│   │   └── index.ts
│   ├── types/               # Tipos TypeScript
│   │   ├── api.ts
│   │   ├── navigation.ts
│   │   └── index.ts
│   └── utils/               # Funciones utilitarias
│       ├── formatters.ts
│       └── index.ts
├── assets/                  # Recursos (imágenes, fuentes)
│   ├── images/
│   └── fonts/
├── App.tsx                  # Componente principal
├── app.json                 # Configuración de Expo
├── package.json             # Dependencias
├── tsconfig.json            # Configuración TypeScript
├── .env.example             # Variables de entorno ejemplo
├── .eslintrc.json          # Configuración ESLint
└── prettier.config.js       # Configuración Prettier
```

## 🛠 Scripts Disponibles

```bash
# Inicia la aplicación en modo desarrollo
npm start

# Ejecuta en Android
npm run android

# Ejecuta en iOS
npm run ios

# Ejecuta en web
npm run web

# Ejecuta pruebas
npm test

# Verifica linting
npm run lint

# Verifica tipos
npm run type-check
```

## 📱 Componentes Disponibles

### Button
Componente de botón personalizable con variantes.
```tsx
<Button 
  title="Presionar" 
  onPress={handlePress}
  variant="primary"
/>
```

### Input
Campo de entrada con validación de errores.
```tsx
<Input 
  label="Email" 
  placeholder="tu@email.com"
  error={error}
/>
```

### Loading
Indicador de carga.
```tsx
<Loading size="large" />
```

### Error
Componente de error.
```tsx
<Error message="Algo salió mal" />
```

## 🎨 Tema

El tema está centralizado en `src/config/theme.ts` con:
- Colores predefinidos
- Espaciado consistente
- Tamaños de fuente
- Radios de borde

## 🔄 Navegación

La navegación está configurada en `src/navigation/RootNavigator.tsx` usando React Navigation con Stack Navigator.

### Pantallas:
- **Home**: Pantalla principal
- **Details**: Pantalla de detalles (recibe parámetros)
- **Settings**: Configuración de la app

## 📡 API

Cliente HTTP configurado en `src/config/api.ts` usando Axios.

```tsx
import { api } from '@config/api';

// GET
const { data } = await api.get('/endpoint');

// POST
const { data } = await api.post('/endpoint', { body });

// PUT
const { data } = await api.put('/endpoint', { body });

// DELETE
await api.delete('/endpoint');
```

## 🧪 Testing

Para ejecutar pruebas:
```bash
npm test
```

## 📝 Convenciones

- Componentes funcionales con TypeScript
- Interfaces claramente definidas
- Estilos con StyleSheet
- Imports con rutas alias (@components, @screens, etc.)
- Nombres en PascalCase para componentes

## 🚀 Deployment

Para compilar y distribuir:

```bash
# Build Android
eas build --platform android

# Build iOS
eas build --platform ios
```

## 📚 Recursos

- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [TypeScript React Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

## 📄 Licencia

MIT

## 👤 Autor

Tu nombre/Empresa

---

¡Happy Coding! 🎉
