import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { AppStackParamList } from '@types/navigation';
import { TouristDashboard } from '../screens/TouristDashboard';
import { ProviderDashboard } from '../screens/ProviderDashboard';
import { HomeScreen, DetailsScreen, SettingsScreen } from '@screens/index';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../../domain/entities';

const Stack = createNativeStackNavigator<AppStackParamList>();

export const AppNavigator: React.FC = () => {
  const { user } = useAuth();

  const initialRouteName =
    user?.role === UserRole.TOURIST ? 'TouristDashboard' : 'ProviderDashboard';

  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="TouristDashboard" component={TouristDashboard} />
      <Stack.Screen name="ProviderDashboard" component={ProviderDashboard} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Details" component={DetailsScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
};
