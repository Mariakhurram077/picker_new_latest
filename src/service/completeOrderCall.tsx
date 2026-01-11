import { Alert } from "react-native";
import { useProducts } from "../context/ProductsContext";

export const useCompleteOrder = () => {
    const { completeOrderCheck } = useProducts();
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
        confirmOrder();
    };

    const confirmOrder = () => {
        console.log("CONFIRM ORDER API CALL");
    };

    return { handleCompleteOrder };
};
