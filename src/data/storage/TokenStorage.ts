import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = '@wildtour_token';
const USER_KEY = '@wildtour_user';

export class TokenStorage {
  static async saveToken(token: string): Promise<void> {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  }

  static async getToken(): Promise<string | null> {
    return await AsyncStorage.getItem(TOKEN_KEY);
  }

  static async removeToken(): Promise<void> {
    await AsyncStorage.removeItem(TOKEN_KEY);
  }

  static async saveUser(user: string): Promise<void> {
    await AsyncStorage.setItem(USER_KEY, user);
  }

  static async getUser(): Promise<string | null> {
    return await AsyncStorage.getItem(USER_KEY);
  }

  static async removeUser(): Promise<void> {
    await AsyncStorage.removeItem(USER_KEY);
  }

  static async clear(): Promise<void> {
    await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
  }
}
