import { TokenStorage } from '@marketplace/api-client/src/storage';

export const webStorage: TokenStorage = {
  async getToken() {
    return localStorage.getItem('token');
  },
  async setToken(token: string) {
    localStorage.setItem('token', token);
  },
  async removeToken() {
    localStorage.removeItem('token');
  },
  async getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },
  async setUser(user: any) {
    localStorage.setItem('user', JSON.stringify(user));
  },
  async removeUser() {
    localStorage.removeItem('user');
  },
};