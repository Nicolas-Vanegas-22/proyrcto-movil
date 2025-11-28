import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { RootNavigator } from '@navigation/index';

const App: React.FC = () => {
  return (
    <SafeAreaProvider>
      <RootNavigator />
      <StatusBar barStyle="dark-content" />
    </SafeAreaProvider>
  );
};

export default App;
