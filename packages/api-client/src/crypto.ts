import CryptoJS from 'crypto-js';

const SECRET_KEY = 'your-secret-key-min-32-chars-long!!'; // Change in production

export const encrypt = (data: any): string => {
  const json = JSON.stringify(data);
  return CryptoJS.AES.encrypt(json, SECRET_KEY).toString();
};

export const decrypt = (encrypted: string): any => {
  const bytes = CryptoJS.AES.decrypt(encrypted, SECRET_KEY);
  const json = bytes.toString(CryptoJS.enc.Utf8);
  return JSON.parse(json);
};