export type ProcessOrderItem = {
    id: string;
    sku: string;
    qty: number;
    legacyId: string;
    name: string;
    description: string;
    imageUrl: string;
    bin: string | null;
    scannedQty: number;
    price: number;
    missingQty: number | null;
    customizationJson: string | null;
    barcodes: string[];
    withReminder: boolean;
    brandPromotionalCard: boolean;
    serialNumbers: string[] | null;
    productRefId: string;
    pmiProductType: string | null;
    unit: string;
    pluWeightThreshold: number;
    scannedBarcodes: string[] | null;
    baseWeight: string;
    weightedQuantity: number | null;
    variants: string[] | null;
    parentId: string;
    isTotssyItem: boolean;
    variantConfig: string | null;
    isVirtualItem: boolean;
    isLocalItem: boolean;
    digitalItemsData: any[];
    pmiitem: boolean;
  };
  
  export type ProcessOrderResponse = {
    items: ProcessOrderItem[];
    orderVoiceNote: string;
    message: string;
  };
  