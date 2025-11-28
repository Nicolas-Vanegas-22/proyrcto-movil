import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { RootNavigator } from './src/presentation/navigation';
import { AuthProvider } from './src/presentation/context';

const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <RootNavigator />
        <StatusBar barStyle="dark-content" />
      </AuthProvider>
    </SafeAreaProvider>
  );
};

export default App;
