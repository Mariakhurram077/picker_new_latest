import { ActiveOrdersResponse } from "../types/ActiveOrdersResponse";
import { apiClient } from "./apiClient";

export async function getActiveOrders(): Promise<ActiveOrdersResponse> {
  const response = await apiClient.get("orders/active");
  return response;
}
