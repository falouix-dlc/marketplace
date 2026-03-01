// Abstract storage - works on web (localStorage) and mobile (AsyncStorage)
export interface TokenStorage {
  getToken(): Promise<string | null>;
  setToken(token: string): Promise<void>;
  removeToken(): Promise<void>;
  
  getUser(): Promise<any | null>;
  setUser(user: any): Promise<void>;
  removeUser(): Promise<void>;
}