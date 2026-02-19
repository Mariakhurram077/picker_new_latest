import { getBaseUrl, getToken } from "./localStorageManager";

async function request(endpoint: string, options: RequestInit = {}) {
  const token = getToken();
  const baseUrl = await getBaseUrl();

  const headers: HeadersInit_ = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${baseUrl}${endpoint}`, {
    ...options,
    headers,
  });

  let responseData;
  try {
    responseData = await response.json();
  } catch {
    responseData = {};
  }

  if (!response.ok) {
    const message = responseData?.message || `API error: ${response.status}`;
    throw new Error(message);
  }

  return responseData;
}

export const apiClient = {
  get: (endpoint: string) =>
    request(endpoint, { method: "GET" }),

  post: (endpoint: string, body: any) =>
    request(endpoint, {
      method: "POST",
      body: JSON.stringify(body),
    }),

  put: (endpoint: string, body: any) =>
    request(endpoint, {
      method: "PUT",
      body: JSON.stringify(body),
    }),

  delete: (endpoint: string) =>
    request(endpoint, { method: "DELETE" }),
};
