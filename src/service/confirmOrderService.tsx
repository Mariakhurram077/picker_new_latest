import { apiClient } from "./apiClient";
import { ConfirmOrderRequest } from "../types/ConfirmOrderRequest";
import { GenericResponse } from "../types/GenericResponse";

export async function confirmOrderAPI(orderId: string, payload: ConfirmOrderRequest): Promise<GenericResponse> {
    const response = await apiClient.post(`orders/${orderId}/confirm`,
        payload
    );
    return response;
}