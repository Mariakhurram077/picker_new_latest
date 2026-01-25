import { GenericResponse } from "../types/GenericResponse";
import { ProcessOrderResponse } from "../types/ProcessOrderResponse";
import { apiClient } from "./apiClient";

export async function processOrders(orderId: string): Promise<ProcessOrderResponse> {
    const response = await apiClient.post(`orders/${orderId}/process`, {});
    return response;
}

export async function stopProcessing(orderId: string): Promise<GenericResponse> {
    const response = await apiClient.post(`orders/${orderId}/process/stop`, {});
    return response;
}
