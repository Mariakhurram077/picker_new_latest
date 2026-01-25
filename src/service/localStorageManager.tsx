import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORE_KEY, TOKEN_KEY } from '../utils/Constants';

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

