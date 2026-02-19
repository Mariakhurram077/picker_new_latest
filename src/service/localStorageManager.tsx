import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORE_KEY, TOKEN_KEY, SERVER_KEY, BASE_URL_STAGING, BASE_URL_LIVE } from '../utils/Constants';

let authToken: string | null = null;
let storeName: string | null = null;

export async function setToken(token: string) {
  authToken = token;
  await AsyncStorage.setItem(TOKEN_KEY, token);
}

export function getToken(): string | null {
  return authToken;
}

export async function loadToken() {
  authToken = await AsyncStorage.getItem(TOKEN_KEY);
  return authToken;
}

export async function clearToken() {
  authToken = null;
  await AsyncStorage.removeItem("AUTH_TOKEN");

}

export async function setStoreName(name: string) {
  storeName = name;
  await AsyncStorage.setItem(STORE_KEY, name);
}

export async function getStoreName(): Promise<string | null> {
  storeName = await AsyncStorage.getItem(STORE_KEY);
  return storeName;
}

export const setBaseUrl = async (server: string) => {
  await AsyncStorage.setItem(SERVER_KEY, server)
}
export const getBaseUrl = async () => {
  const env = await AsyncStorage.getItem(SERVER_KEY);
  return env === 'STAGING' ? BASE_URL_STAGING : BASE_URL_LIVE;
};

