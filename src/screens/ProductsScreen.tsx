import { ProcessOrderProps } from "../types/navigationTypes";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ScannedItems from "./bottomtab/ScannedItems";
import PendingItems from "./bottomtab/PendingItems";
import BagsTab from "./bottomtab/BagsTab";
import BottomTabBar from "./bottomtab/BottomTabBar";
import {
    ActivityIndicator,
    Alert,
    BackHandler,
    Image,
    Platform,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    ToastAndroid,
    View,
} from "react-native";
import colors from "../assets/colors";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useEffect, useRef, useState } from "react";
import { stopProcessing } from "../service/processOrderService";
import { AlertDialog } from "../components/AlertDialog";
import { useProducts } from "../context/ProductsContext";
import { useCompleteOrder } from "../service/completeOrderCall";
import { NativeModules, DeviceEventEmitter } from "react-native";
import { images } from "../assets/images/Images";

const Container: any = Platform.OS === "ios" ? SafeAreaView : View;

function ProductsScreen({ navigation, route }: ProcessOrderProps) {
    const Tabs = createBottomTabNavigator();
    const orderId = route.params.orderId;
    const orderNumber = route.params.sequenceNumber

    const { resetProducts, setOrderId, scanBarcode, addBag, items } = useProducts();

    const [stopOrderProcessing, setStopOrderProcessing] = useState(false);
    const [isOrderCompleted, setIsOrderCompleted] = useState(false);
    const [secondsElapsed, setSecondsElapsed] = useState(0);


    const allowExitRef = useRef(false);

    const { ZebraScanner } = NativeModules;
    
    const handleZebraScan = (barcode: string) => {
        ToastAndroid.show(
            `Barcode detected: ${barcode}`,
            ToastAndroid.LONG
        );
        const code = barcode.trim();
        if (code.toLowerCase().includes("bag")) {
            const res = addBag(code);
            if (!res.success && res.reason === "DUPLICATE") {
                Alert.alert(
                    "Bag already scanned",
                    "This bag has already been scanned."
                );
            }

            return;
        }

        const item = items.find(
            (i) =>
                i.scannedQty < i.qty &&
                (i.sku === code || i.barcodes?.includes(code))
        );

        if (!item) {
            Alert.alert("Invalid barcode", "Item not found in order");
            return;
        }

        scanBarcode(item.id, code);
    };
    const formatTime = (totalSeconds: number) => {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, "0")}:${seconds
            .toString()
            .padStart(2, "0")}`;
    };
    const time = formatTime(secondsElapsed);

    const { handleCompleteOrder, loading } = useCompleteOrder(
        navigation,
        time,
        () => {
            allowExitRef.current = true;
            setIsOrderCompleted(true);
        },

    );

    useEffect(() => {
        ZebraScanner.startListening();
        const sub = DeviceEventEmitter.addListener(
            "ZEBRA_SCAN",
            (barcode: string) => {
                handleZebraScan(barcode);
            }
        );

        return () => {
            sub.remove();
            ZebraScanner.stopListening();
        };
    }, []);
    useEffect(() => {
        setOrderId(orderId);
    }, [orderId]);

    const showStopProcessingDialog = () => {
        Alert.alert(
            "Stop Processing?",
            "If you go back all scanned items will be lost.",
            [
                { text: "CANCEL", style: "cancel" },
                {
                    text: "GO BACK",
                    style: "destructive",
                    onPress: () => stopProcessingOrder(orderId),
                },
            ]
        );
    };

    useFocusEffect(
        useCallback(() => {
            const onBackPress = () => {
                if (allowExitRef.current || isOrderCompleted) {
                    return false;
                }
                showStopProcessingDialog();
                return true;
            };

            const sub = BackHandler.addEventListener(
                "hardwareBackPress",
                onBackPress
            );

            return () => sub.remove();
        }, [isOrderCompleted])
    );

    useEffect(() => {
        const unsubscribe = navigation.addListener(
            "beforeRemove",
            (e) => {
                if (allowExitRef.current || isOrderCompleted) {
                    return;
                }
                e.preventDefault();
                showStopProcessingDialog();
            }
        );

        return unsubscribe;
    }, [navigation, isOrderCompleted]);

    const stopProcessingOrder = async (orderId: string) => {
        try {
            allowExitRef.current = true;
            setStopOrderProcessing(true);
            await stopProcessing(orderId);
        } catch (error: any) {
            AlertDialog({
                title: "Error",
                message: error.message || "Something went wrong!",
                onPress() { },
            });
        } finally {
            resetProducts();
            setStopOrderProcessing(false);
            navigation.goBack();
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            setSecondsElapsed((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);


    return (
        <Container style={style.container}>
            <StatusBar barStyle="light-content" />

            <View style={style.header}>
                <View style={style.headerRow}>
                    <View style={style.leftGroup}>
                        <Text style={style.orderText}>
                            #{orderNumber}
                        </Text>
                        <Image source={images.profileIcon} style={style.icon} />

                    </View>
                    <Text style={style.timerText}>
                        {time}
                    </Text>
                </View>
            </View>



            <Tabs.Navigator
                tabBar={(props) => <BottomTabBar {...props} />}
                screenOptions={{ headerShown: false }}
            >
                <Tabs.Screen name="PENDING">
                    {() => <PendingItems onComplete={handleCompleteOrder} />}
                </Tabs.Screen>

                <Tabs.Screen name="SCANNED">
                    {() => <ScannedItems onComplete={handleCompleteOrder} />}
                </Tabs.Screen>

                <Tabs.Screen name="BAGS">
                    {() => <BagsTab onComplete={handleCompleteOrder} />}
                </Tabs.Screen>
            </Tabs.Navigator>

            {(stopOrderProcessing || loading) && (
                <View style={style.overlay}>
                    <ActivityIndicator size="large" color={colors.btnTextColor} />
                </View>
            )}
        </Container>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.screenBg,
        paddingBottom: 30,
    },
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
    },
    header: {
        backgroundColor: colors.greenBg,
        paddingTop: Platform.select({
            ios: 20,
            android: StatusBar.currentHeight,
        }),
        paddingHorizontal: 16,
        height: 90,
        justifyContent: "center",
    },

    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },

    leftGroup: {
        flexDirection: "row",
        alignItems: "center",
    },

    icon: {
        height: 30,
        width: 28,
        color: "#fff"
    },

    orderText: {
        color: "#fff",
        fontSize: 20,
        marginEnd: 20,
        marginStart: 10,
        fontFamily: "Poppins-SemiBold",
    },

    timerText: {
        color: colors.redDark,
        fontSize: 18,
        paddingVertical: 5,
        paddingHorizontal: 15,
        fontFamily: "Poppins-Mono",
        fontWeight: "bold",
        backgroundColor: "white"
    }

});

export default ProductsScreen;
