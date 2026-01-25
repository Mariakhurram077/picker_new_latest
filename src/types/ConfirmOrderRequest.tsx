import { ProcessOrderItem } from "./ProcessOrderResponse";

export type ConfirmOrderRequest = {
  scannedItems: ProcessOrderItem[];
  bags: ProcessOrderItem[];
};
