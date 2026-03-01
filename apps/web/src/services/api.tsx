import { ApiClient } from '@marketplace/api-client/src';
import { webStorage } from '../storage/webStorage';

export const apiClient = new ApiClient(
     'http://localhost:3000',
  webStorage
);