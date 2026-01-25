import { Alert } from "react-native";
import { useProducts } from "../context/ProductsContext";
import { showOrderCompleteAlert } from "../components/CompleteOrderPopup";
import { useState } from "react";
import { confirmOrderAPI } from "./confirmOrderService";

export const useCompleteOrder = (
  navigation: any,
  orderTime: string,
  onOrderCompleted: () => void
) => {
  const {
    completeOrderCheck,
    items,
    bags,
    getConfirmOrderPayload,
    resetProducts,
    orderId
  } = useProducts();

  const totalQty = items.reduce((s, i) => s + i.qty, 0);
  const scannedQty = items.reduce((s, i) => s + i.scannedQty, 0);
  const bagsCount = bags.length;

  const [loading, setLoading] = useState(false);

  const handleCompleteOrder = () => {
    const result = completeOrderCheck();

    if (!result.canProceed) {
      if (result.reason === "ITEMS_PENDING") {
        Alert.alert(
          "",
          "You have to scan all items before completing the order.",
          [{ text: "DISMISS", style: "cancel" }]
        );
        return;
      }

      if (result.reason === "NO_BAG") {
        Alert.alert(
          "Start a new Cart?",
          "Please scan a bag to complete the order.",
          [{ text: "DISMISS", style: "cancel" }]
        );
        return;
      }
    }

    showOrderCompleteAlert({
      scannedQty,
      totalQty,
      bagsCount,
      orderTime,
      onOrderReady,
    });
  };

  const onOrderReady = async () => {
    try {
      setLoading(true);

      const payload = getConfirmOrderPayload();
      await confirmOrderAPI(orderId!, payload);

      resetProducts();

      onOrderCompleted();

      navigation.reset({
        index: 0,
        routes: [{ name: "ActiveOrdersScreen" }],
      });
    } catch (error: any) {
      Alert.alert(
        "Error",
        error.message || "Failed to confirm order"
      );
    } finally {
      setLoading(false);
    }
  };

  return { handleCompleteOrder, loading };
};
