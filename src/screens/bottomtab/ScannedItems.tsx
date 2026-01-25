import { Alert, FlatList, View } from "react-native";
import { useProducts } from "../../context/ProductsContext";
import ProductsRow from "../../components/ProductsRow";
import CompleteOrderButton from "../../components/CompleteOrderButton";

function ScannedItems({ onComplete }: { onComplete: () => void }): React.JSX.Element {
    const { items, unscanItem } = useProducts();
    const scannedItems = items.filter(
        (item) => item.scannedQty > 0
    );
    const handleLongPress = (item: any) => {
        Alert.alert(
            `${item.scannedQty} × ${item.name}`,
            "Remove above items from scanned?",
            [
                {
                    text: "CANCEL",
                    style: "cancel",
                },
                {
                    text: "REMOVE FROM SCANNED",
                    style: "destructive",
                    onPress: () => unscanItem(item.id),
                },
            ],
            {
                cancelable: true,
            }
        );
    };

    return (
        <View style={{ flex: 1 }}>
            <FlatList
                data={scannedItems}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ProductsRow
                        itemName={item.name}
                        imageUrl={item.imageUrl}
                        sku={item.sku}
                        qty={item.qty}
                        scannedQty={item.scannedQty}
                        onLongPress={() => handleLongPress(item)}
                    />
                )}
                ListFooterComponent={
                    <View style={{ marginTop: 20 }}>
                        <CompleteOrderButton
                            title="COMPLETE ORDER"
                            onPress={onComplete}
                        />
                    </View>
                }
                contentContainerStyle={{
                    paddingHorizontal: 8,
                    paddingTop: 15,
                    paddingBottom: 120,
                }}
            />
        </View>
    );
}
export default ScannedItems;