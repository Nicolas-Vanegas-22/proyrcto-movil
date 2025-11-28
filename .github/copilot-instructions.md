# Instrucciones para GitHub Copilot

## Estructura del Proyecto React Native

Este es un proyecto de React Native con Expo configurado con:
- TypeScript para type safety
- React Navigation para navegación
- Componentes reutilizables
- Configuración de tema centralizada
- Cliente API con Axios

## Guías de Desarrollo

### Al Crear Componentes
1. Usar componentes funcionales con TypeScript
2. Definir PropTypes/Interfaces claras
3. Usar StyleSheet para estilos
4. Exportar desde index.ts de la carpeta

### Al Crear Pantallas
1. Aceptar props de navegación (navigation, route)
2. Usar SafeAreaView como contenedor raíz
3. Implementar carga y manejo de errores
4. Usar componentes del proyecto

### Al Hacer Llamadas API
1. Usar el cliente configurado en `src/config/api.ts`
2. Respetar los tipos definidos en `src/types/api.ts`
3. Manejar errores apropiadament
4. Usar `useLoading` para estados de carga

### Convenciones
- Rutas alias: @components, @screens, @navigation, @utils, @hooks, @types, @config
- Nombres en PascalCase para componentes y screens
- Nombres en camelCase para funciones y variables
- Archivos de componentes con extensión .tsx
