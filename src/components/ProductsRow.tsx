import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import colors from "../assets/colors";
import { ImageSourcePropType } from 'react-native';

type Props = {
    itemName?: string;
    imageUrl?: string | ImageSourcePropType;
    sku?: string;
    qty?: number;
    scannedQty?: number;
    onPress?: () => void;
    onLongPress?: () => void;
};


function ProductsRow(props: Props): React.JSX.Element {
    return (
        <Pressable
            onPress={props.onPress}
            onLongPress={props.onLongPress}  
            delayLongPress={500}             
            disabled={!props.onPress && !props.onLongPress}
            style={style.container}>
            {props.imageUrl && (
                <Image
                    source={typeof props.imageUrl === 'string' ? { uri: props.imageUrl } : props.imageUrl}
                    style={style.image}
                    resizeMode="contain"
                />
            )}

            <View style={style.middle}>
                {props.itemName && (
                    <Text style={style.name} numberOfLines={4}>
                        {props.itemName}
                    </Text>
                )}

                {props.sku && (
                    <Text style={style.sku}>
                        {props.sku}
                    </Text>
                )}
            </View>

            {typeof props.qty === "number" &&
                typeof props.scannedQty === "number" && (
                    <View style={style.right}>
                        <Text
                            style={[
                                style.qty,
                                props.scannedQty < props.qty && style.qtyRed,
                            ]}
                        >
                            {props.scannedQty}/{props.qty}
                        </Text>
                    </View>
                )}
        </Pressable>
    );
}

const style = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: "white",
        padding: 14,
        elevation: 5,
        marginBottom: 10,
        borderRadius: 4
    },
    image: {
        width: 70,
        height: 70
    },
    middle: {
        flex: 1,
        marginLeft: 12,
    },

    name: {
        fontSize: 18,
        fontWeight: "500",
        color: colors.lightBlack
    },

    sku: {
        fontSize: 16,
        color: colors.lightBlack,
        marginTop: 2,
    },

    right: {
        marginLeft: 8,
        alignItems: "flex-end",
    },

    qty: {
        fontSize: 20,
        fontWeight: "bold",
        color: colors.lightBlack,
    },
    qtyRed: {
        color: colors.redDark
    },

});
export default ProductsRow;