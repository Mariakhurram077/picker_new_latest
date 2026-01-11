import { apiClient } from "./apiClient";

export async function loginUser(userName: string, password: string) {
  return apiClient.post("login", {
    userName,
    password,
    appName: "NokNok Merchant",
    os: "android",
  });
}
