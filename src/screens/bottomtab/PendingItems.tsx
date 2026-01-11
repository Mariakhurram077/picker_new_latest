import { Alert, FlatList, View } from "react-native";
import { useProducts } from "../../context/ProductsContext";
import CompleteOrderButton from "../../components/CompleteOrderButton";
import ProductsRow from "../../components/ProductsRow";
import { useNavigation } from "@react-navigation/native";
import { Camera } from "react-native-vision-camera";
import { useCompleteOrder } from "../../service/completeOrderCall";

function PendingItems(): React.JSX.Element {
    const { items } = useProducts();
    const navigation = useNavigation<any>();

    const pending = items.filter(
        (item) => item.scannedQty < item.qty
    );
    const { handleCompleteOrder } = useCompleteOrder();

    const requestCameraPermissionAndNavigate = async (itemId: string) => {
        let status = Camera.getCameraPermissionStatus();

        if (status !== "granted") {
            status = await Camera.requestCameraPermission();
        }

        if (status === "granted") {
            navigation.navigate("CameraScreen", {
                itemId: itemId, mode: "ITEM",

            });
        } else {
            Alert.alert(
                "Camera Permission Required",
                "Please allow camera access to scan items."
            );
        }
    };

    return (
        <FlatList
            data={pending}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <ProductsRow
                    itemName={item.name}
                    imageUrl={item.imageUrl}
                    sku={item.sku}
                    qty={item.qty}
                    scannedQty={item.scannedQty}
                    onPress={() =>
                        requestCameraPermissionAndNavigate(item.id)
                    }
                />
            )}
            ListFooterComponent={
                <View style={{ marginTop: 20 }}>
                    <CompleteOrderButton
                        title="COMPLETE ORDER"
                        onPress={() => {
                            handleCompleteOrder()
                        }}
                    />
                </View>
            }
            contentContainerStyle={{
                paddingHorizontal: 8,
                paddingTop: 15,
                paddingBottom: 120,
            }}
        />
    );
}

export default PendingItems;
