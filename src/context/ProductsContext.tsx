import React, { createContext, useContext, useState } from "react";
import { ProcessOrderItem } from "../types/ProcessOrderResponse"

type ProductsContextType = {
    items: ProcessOrderItem[],
    setInitialItems: (items: ProcessOrderItem[]) => void;
    scanBarcode: (itemId: string, barcode: string) => {
        success: boolean;
        isCompleted: boolean;
    };
    addBag: (
        barcode: string
    ) => { success: boolean; reason?: "INVALID" | "DUPLICATE" };
    bags: string[];
    unscanItem: (itemId: string) => void;
    removeBag: (barcode: string) => void;
    completeOrderCheck: () =>
        | { canProceed: false; reason: "ITEMS_PENDING" }
        | { canProceed: false; reason: "NO_BAG" }
        | { canProceed: true };

}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);
export const ProductProvider = ({ children }: { children: React.ReactNode }) => {
    const [items, setItems] = useState<ProcessOrderItem[]>([]);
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

    const [bags, setBags] = useState<string[]>([]);

    const addBag = (
        barcode: string
    ): { success: boolean; reason?: "INVALID" | "DUPLICATE" } => {
        const normalized = barcode.toLowerCase();

        if (!normalized.includes("bag")) {
            return { success: false, reason: "INVALID" };
        }
        const alreadyExists = bags.some(
            (b) => b.toLowerCase() === normalized
        );

        if (alreadyExists) {
            return { success: false, reason: "DUPLICATE" };
        }

        setBags((prev) => [...prev, barcode]);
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
                (b) => b.toLowerCase() !== barcode.toLowerCase()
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

    return (
        <ProductsContext.Provider value={{
            items, setInitialItems,
            scanBarcode, addBag,
            bags, unscanItem,
            removeBag, completeOrderCheck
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