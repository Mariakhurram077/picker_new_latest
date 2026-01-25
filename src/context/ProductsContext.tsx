import React, { createContext, useContext, useState } from "react";
import { ProcessOrderItem } from "../types/ProcessOrderResponse"

type ProductsContextType = {
    orderId: string | null;
    setOrderId: (id: string) => void;
    items: ProcessOrderItem[],
    setInitialItems: (items: ProcessOrderItem[]) => void;
    scanBarcode: (itemId: string, barcode: string) => {
        success: boolean;
        isCompleted: boolean;
    };
    addBag: (
        barcode: string
    ) => { success: boolean; reason?: "INVALID" | "DUPLICATE" };
    bags: ProcessOrderItem[];
    unscanItem: (itemId: string) => void;
    removeBag: (barcode: string) => void;
    completeOrderCheck: () =>
        | { canProceed: false; reason: "ITEMS_PENDING" }
        | { canProceed: false; reason: "NO_BAG" }
        | { canProceed: true };
    resetProducts: () => void;
    getConfirmOrderPayload: () => {
        scannedItems: ProcessOrderItem[];
        bags: ProcessOrderItem[];
    };
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);
export const ProductProvider = ({ children }: { children: React.ReactNode }) => {
    const [items, setItems] = useState<ProcessOrderItem[]>([]);
    const [orderId, setOrderId] = useState<string | null>(null);

    const setInitialItems = (items: ProcessOrderItem[]) => {
        setItems(
            items.map((item) => ({
                ...item,
                scannedQty: item.scannedQty ?? 0,
            }))
        )
    }
    const scanBarcode = (
        itemId: string,
        barcode: string
    ): { success: boolean; isCompleted: boolean } => {
        let result = { success: false, isCompleted: false };

        setItems((prevItems) =>
            prevItems.map((item) => {
                if (item.id !== itemId) return item;

                const matches =
                    item.sku === barcode ||
                    item.barcodes?.includes(barcode);

                if (!matches) return item;

                if (item.scannedQty >= item.qty) return item;

                const newScannedQty = item.scannedQty + 1;

                result = {
                    success: true,
                    isCompleted: newScannedQty === item.qty,
                };

                return {
                    ...item,
                    scannedQty: newScannedQty,
                };
            })
        );

        return result;
    };

    const [bags, setBags] = useState<ProcessOrderItem[]>([]);

    const addBag = (
        barcode: string
    ): { success: boolean; reason?: "INVALID" | "DUPLICATE" } => {
        const normalized = barcode.toLowerCase();

        if (!normalized.includes("bag")) {
            return { success: false, reason: "INVALID" };
        }

        const alreadyExists = bags.some(
            (b) => b.sku.toLowerCase() === normalized
        );

        if (alreadyExists) {
            return { success: false, reason: "DUPLICATE" };
        }

        const bagItem: ProcessOrderItem = {
            id: normalized,
            sku: barcode,
            name: "Bag",
            qty: 0,
            scannedQty: 0,
            imageUrl: "",
            description: "",
            bin: null,
            missingQty: 0,
            barcodes: [],
            withReminder: false,
            brandPromotionalCard: false,
            serialNumbers: null,
            productRefId: "",
            pmiProductType: "",
            unit: "",
            pluWeightThreshold: 0,
            scannedBarcodes: null,
            baseWeight: "",
            weightedQuantity: null,
            variants: null,
            parentId: "",
            isTotssyItem: false,
            variantConfig: null,
            isVirtualItem: false,
            isLocalItem: false,
            digitalItemsData: [],
            pmiitem: false,
            price: 0,
            legacyId: "",
            customizationJson: null
        };

        setBags((prev) => [...prev, bagItem]);
        return { success: true };
    };


    const unscanItem = (itemId: string) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === itemId
                    ? { ...item, scannedQty: 0 }
                    : item
            )
        );
    };

    const removeBag = (barcode: string) => {
        setBags((prev) =>
            prev.filter(
                (b) => b.sku.toLowerCase() !== barcode.toLowerCase()
            )
        );
    };


    const completeOrderCheck = () => {
        const hasPendingItems = items.some(
            (item) => item.scannedQty < item.qty
        );

        if (hasPendingItems) {
            return { canProceed: false, reason: "ITEMS_PENDING" } as const;
        }

        if (bags.length === 0) {
            return { canProceed: false, reason: "NO_BAG" } as const;
        }

        return { canProceed: true } as const;
    };
    const resetProducts = () => {
        setItems([]);
        setBags([]);
    };

    const getConfirmOrderPayload = () => {
        const scannedItems = items
            .filter(item => item.scannedQty > 0)
            .map(item => ({
                ...item,
                quantity: item.scannedQty,
            }));

        return {
            scannedItems,
            bags,
        };
    };

    return (
        <ProductsContext.Provider value={{
            items, setInitialItems,
            scanBarcode, addBag,
            bags, unscanItem,
            removeBag, completeOrderCheck,
            resetProducts,
            getConfirmOrderPayload,
            orderId,
            setOrderId
        }}>
            {children}
        </ProductsContext.Provider>
    );
};

export const useProducts = () => {
    const ctx = useContext(ProductsContext);
    if (!ctx) {
        throw new Error("useProducts must be used inside ProductsProvider");
    }
    return ctx;
};