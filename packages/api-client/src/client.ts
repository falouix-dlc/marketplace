import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from 'axios';
import { TokenStorage } from './storage';
import { encrypt, decrypt } from './crypto';

export class ApiClient {
  private axios: AxiosInstance;
  private storage: TokenStorage;
  private baseURL: string;

  constructor(baseURL: string, storage: TokenStorage) {
    this.baseURL = baseURL;
    this.storage = storage;
    
    this.axios = axios.create({
      baseURL,
      headers: { 'Content-Type': 'application/json' },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // REQUEST INTERCEPTOR - Add token + encrypt
    this.axios.interceptors.request.use(
      async (config) => {
        const token = await this.storage.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // Encrypt sensitive data if needed
        if (config.data && config.headers['X-Encrypt']) {
          config.data = { encrypted: encrypt(config.data) };
          delete config.headers['X-Encrypt'];
        }

        console.log('Request:', config.method?.toUpperCase(), config.url);
        return config;
      },
      (error) => Promise.reject(error)
    );

    // RESPONSE INTERCEPTOR - Decrypt + error handling
    this.axios.interceptors.response.use(
      (response) => {
        // Decrypt if encrypted response
        console.log('Response:', response.status, response);
        if (response.data?.encrypted) {
          response.data = decrypt(response.data.encrypted);
        }
        return response;
      },
      async (error: AxiosError) => {
        if (error.response?.status === 401) {
          await this.storage.removeToken();
          await this.storage.removeUser();
          // Trigger logout event
          window.dispatchEvent(new Event('auth:logout'));
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth methods
  async login(email: string, password: string) {
    const res = await this.axios.post('/auth/login', { email, password });
    console.log('Login res response:', res);
    await this.storage.setToken(res.data.access_token);
    await this.storage.setUser(res.data.user);
    return res.data;
  }

  async logout() {
    await this.storage.removeToken();
    await this.storage.removeUser();
  }

  // Generic methods
  get(url: string, config?: AxiosRequestConfig) {
    return this.axios.get(url, config);
  }

  post(url: string, data?: any, config?: AxiosRequestConfig) {
    return this.axios.post(url, data, config);
  }

  patch(url: string, data?: any, config?: AxiosRequestConfig) {
    return this.axios.patch(url, data, config);
  }

  delete(url: string, config?: AxiosRequestConfig) {
    return this.axios.delete(url, config);
  }

  // Users
  getUsers() {
    return this.get('/users');
  }

  createUser(data: any) {
    return this.post('/users', data);
  }
}