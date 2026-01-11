import { ActivityIndicator, FlatList, Image, Platform, Pressable, StatusBar, StyleSheet, Text, View } from "react-native";
import { ActiveOrdersProps } from "../types/navigationTypes";
import { useEffect, useState } from "react";
import { ActiveOrder } from "../types/ActiveOrdersResponse";
import { getActiveOrders } from "../service/activeOrdersService";
import ActiveOrderCard from "../components/OrderRow";
import colors from "../assets/colors";
import { SafeAreaView } from "react-native-safe-area-context";
import { processOrders } from "../service/processOrderService";
import { AlertDialog } from "../components/AlertDialog";
import { useProducts } from "../context/ProductsContext";
import { getStoreName } from "../service/localStorageManager";
import { images } from "../assets/images/Images";
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

const Container: any = Platform.OS === "ios" ? SafeAreaView : View;

function ActiveOrdersScreen({ navigation }: ActiveOrdersProps): React.JSX.Element {
    const storeName = getStoreName();
    const [activeOrdersData, setActiveOrdersData] = useState<ActiveOrder[]>([]);
    const [isLoadingOrders, setIsLoadingOrders] = useState<boolean>(false);
    const [isProcessingOrder, setIsProcessingOrder] = useState<boolean>(false);
    const { setInitialItems } = useProducts();
    const fetchActiveOrders = async () => {
        try {
            setIsLoadingOrders(true);
            const data = await getActiveOrders();
            if (data.activeOrders && data.activeOrders.length > 0) {
                setActiveOrdersData(data.activeOrders);
            } else {
                setActiveOrdersData([]);
            }
        } catch (error: any) {
            AlertDialog({
                title: "Error",
                message: error.message || "Something went wrong!",
                onPress() { },
            });
        } finally {
            setIsLoadingOrders(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchActiveOrders();
            return () => { };
        }, [])
    );


    const processOrder = async (order: ActiveOrder) => {
        try {
            setIsProcessingOrder(true);
            const data = await processOrders(order.id);
            if (data?.items && data.items.length > 0) {
                setInitialItems(data.items);
                navigateToProcessOrderScreen(order);
            }
            else {
                AlertDialog({
                    title: "Error", message: data.message || "Something went wrong!", onPress() {
                    },
                })
            }
        } catch (error: any) {
            AlertDialog({
                title: "Error", message: error.message || "Something went wrong!", onPress() {
                },
            })
        }
        finally {
            setIsProcessingOrder(false);
        }
    };

    const navigateToProcessOrderScreen = (order: ActiveOrder) => {
        const isProcessing =
            order.currentStatus?.toUpperCase() === "PROCESSING" &&
            order.currentStateCreatedOn != null;

        const startTime = isProcessing
            ? new Date(order.currentStateCreatedOn!)
            : new Date();

        const eta = order.pickData?.pickTime ?? null;

        navigation.navigate("ProcessOrderScreen", {
            orderId: order.id,
            eta: eta,
            sequenceNumber: order.sequenceNumber,
            orderSequence: order.orderSequenceNumber,
            customerName: order.customerName,
            phoneNumber: order.marketCustomer?.phone ?? "",
            createdOn: order.createdOn,
        });
    };


    return (
        <Container style={style.container}>
            <StatusBar
                barStyle="light-content"
            />
            <View style={style.header}>
                <Pressable onPress={fetchActiveOrders} hitSlop={20}>
                    <Image style={style.reloadIcon} source={images.reloadIcon} />
                </Pressable>

                <View style={style.centerContainer}>
                    <Text style={style.activeOrderText}>ACTIVE ORDERS</Text>
                </View>
            </View>
            <View style={style.storeContainer}>
                <Text style={style.storeNameText}>{storeName}</Text>
            </View>
            {isLoadingOrders ? (
                <ActivityIndicator size="large" color={colors.btnTextColor} />
            ) : activeOrdersData.length > 0 ? (
                <FlatList
                    data={activeOrdersData}
                    renderItem={({ item }) =>
                        <ActiveOrderCard
                            sequenceNumber={item.sequenceNumber}
                            customerName={item.customerName}
                            numberOfItems={item.numberOfItems}
                            totalSize={item.totalSize}
                            pickTime={item.pickData?.pickTime ?? 0}
                            orderNumber={item.orderSequenceNumber}
                            notes={item.notes}
                            isStarCustomer={item.isStarCustomer}
                            createdOn={item.createdOn}
                            onPress={() => processOrder(item)}
                        />}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{
                        paddingBottom: 50,
                    }}
                />

            ) : (
                <Text style={style.noActiveOrderText}>No Active Orders Found!</Text>
            )}

            {isProcessingOrder && (
                <View style={style.overlay}>
                    <ActivityIndicator size="large" color={colors.btnTextColor} />
                </View>
            )}
        </Container>
    );

};

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.screenBg
    },

    reloadIcon: {
        width: 25,
        height: 25,
        tintColor: "white",
        marginTop: 30
    },

    centerContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
    },

    activeOrderText: {
        marginTop: 35,
        textAlign: "center",
        fontFamily: "Poppins-SemiBold",
        fontSize: 14,
        color: "white"
    },

    header: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.greenBg,
        paddingHorizontal: 20,
        height: Platform.select({
            ios: 50,
            android: (StatusBar.currentHeight || 0) + 50,
        })
    },

    storeNameText: {
        fontFamily: "Poppins-Medium",
        fontSize: 18,
        color: colors.lightBlack,
        textAlign: 'center',
    },

    storeContainer: {
        borderBottomWidth: 1,
        borderBottomColor: "#ccc",
        padding: 5
    },

    noActiveOrderText: {
        fontSize: 18,
        fontFamily: "Poppins-SemiBold",
        color: colors.lightBlack,
        textAlign: 'center',
        marginTop: 15
    },

    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.2)",
        justifyContent: "center",
        alignItems: "center",
    }

});

export default ActiveOrdersScreen;