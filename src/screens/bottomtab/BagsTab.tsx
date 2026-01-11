import React from "react";
import { FlatList, View, Text, StyleSheet, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useProducts } from "../../context/ProductsContext";
import CompleteOrderButton from "../../components/CompleteOrderButton";
import ProductsRow from "../../components/ProductsRow";
import { images } from "../../assets/images/Images";
import { Camera } from "react-native-vision-camera";
import { useCompleteOrder } from "../../service/completeOrderCall";

function BagsTab(): React.JSX.Element {
    const { bags, removeBag } = useProducts();
    const navigation = useNavigation<any>();
    const { handleCompleteOrder } = useCompleteOrder();

    const requestCameraPermissionAndNavigate = async () => {
        let status = Camera.getCameraPermissionStatus();

        if (status !== "granted") {
            status = await Camera.requestCameraPermission();
        }

        if (status === "granted") {
            navigation.navigate("CameraScreen", {
                mode: "BAG",
            })
        } else {
            Alert.alert(
                "Camera Permission Required",
                "Please allow camera access to scan items."
            );
        }
    };

    const handleLongPress = (barcode: string) => {
        Alert.alert(
            `Bag: ${barcode}`,
            "Removed scanned bag?",
            [
                {
                    text: "CANCEL",
                    style: "cancel",
                },
                {
                    text: "REMOVE FROM SCANNED",
                    style: "destructive",
                    onPress: () => removeBag(barcode),
                },
            ],
            { cancelable: true }
        );
    };

    return (
        <View style={styles.container}>
            <FlatList
                data={bags}
                keyExtractor={(item, index) => item + index}
                renderItem={({ item }) => (
                    <ProductsRow
                        itemName={"Bag"}
                        imageUrl={images.bagIcon}
                        sku={item}
                        onLongPress={() => handleLongPress(item)}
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
                contentContainerStyle={styles.listContent}
            />

            <View style={styles.bottomButton}>
                <CompleteOrderButton
                    title="ADD BAG"
                    onPress={() =>
                        requestCameraPermissionAndNavigate()
                    }
                />
            </View>
        </View>
    );
}

export default BagsTab;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    listContent: {
        paddingHorizontal: 12,
        paddingTop: 20,
        paddingBottom: 140,
    },

    bagItem: {
        backgroundColor: "white",
        padding: 16,
        marginBottom: 10,
        borderRadius: 6,
    },

    bottomButton: {
        position: "absolute",
        bottom: 20,
        left: 120,
        right: 120,
    },
});

