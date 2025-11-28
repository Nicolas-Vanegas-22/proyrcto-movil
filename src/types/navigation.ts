// Auth Stack (antes de iniciar sesión)
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

// App Stack (después de iniciar sesión)
export type AppStackParamList = {
  TouristDashboard: undefined;
  ProviderDashboard: undefined;
  Home: undefined;
  Details: { id: string };
  Settings: undefined;
};

// Root Stack (maneja el flujo completo)
export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  ProfileTab: undefined;
  SettingsTab: undefined;
};
