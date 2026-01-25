import { Alert } from "react-native";

type OrderCompleteAlertParams = {
    scannedQty: number;
    totalQty: number;
    bagsCount: number;
    orderTime: string,
    onOrderReady: () => void;
};

export const showOrderCompleteAlert = ({
    scannedQty,
    totalQty,
    bagsCount,
    orderTime,
    onOrderReady,
}: OrderCompleteAlertParams) => {
    Alert.alert(
        "           Order Complete",
        `TIME               ${orderTime}\nSCANNED       ${scannedQty}/${totalQty}\nBAGS                ${bagsCount}`,
        [
            {
                text: "CANCEL",
                style: "cancel",
            },
            {
                text: "ORDER READY",
                style: "default",
                onPress: onOrderReady,
            },
        ],
        { cancelable: true }
    );
};
