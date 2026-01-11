import { ProcessOrderResponse } from "../types/ProcessOrderResponse";
import { apiClient } from "./apiClient";

export async function processOrders(orderId: string): Promise<ProcessOrderResponse> {
    const response = await apiClient.post(`orders/${orderId}/process`, {});
    return response;
}
