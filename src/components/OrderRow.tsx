import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { formatMinutesSeconds, getElapsedTimeHoursMins } from "../utils/Utilities";
import colors from "../assets/colors";

type OrderRowProps = {
    sequenceNumber: number;
    customerName: string;
    numberOfItems: number;
    totalSize: number;
    pickTime: number;
    orderNumber: string;
    notes: string;
    isStarCustomer: boolean;
    createdOn: number;
    onPress: () => void;
}

export default function ActiveOrderCard(order: OrderRowProps) {
    return (
        <TouchableOpacity style={styles.card} onPress={() => order.onPress()}>
            <View style={styles.sequenceLayout}>
                <Text style={styles.sequenceText}>{order.sequenceNumber ?? "123"}</Text>
            </View>

            {/* {order.isStarCustomer && (
                    <Image
                        source={require("../assets/ic_vip_customer.png")}
                        style={styles.vipBadge}
                    />
                )} */}

            <View style={styles.rightContent}>
                <View style={styles.titleRow}>
                    <Text style={styles.title}>{order.customerName ?? ""}</Text>
                    {/* <Image source={require("../assets/star.png")} style={styles.star} /> */}
                    <Text style={styles.timer}>{getElapsedTimeHoursMins(new Date(order.createdOn), new Date()) ?? ""}</Text>
                </View>

                <Text style={styles.subtitle}>
                    {[
                        order.numberOfItems ? `Q${order.numberOfItems}` : null,
                        order.totalSize ? `S${order.totalSize}` : null,
                        order.pickTime ? `T${formatMinutesSeconds(order.pickTime)}` : null,
                    ]
                        .filter(Boolean)
                        .join(", ")}
                </Text>

                <Text style={styles.orderNumber}>{order.orderNumber ?? ""}</Text>

                <View style={styles.divider} />

                <Text style={styles.notes}>
                    {order.notes && order.notes.trim() !== "" ? order.notes : ""}
                </Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: "row",
        backgroundColor: "white",
        borderRadius: 8,
        elevation: 2,
        alignItems: "center",
        marginHorizontal: 15,
        marginTop: 15,
        paddingBottom: 10
    },

    sequenceLayout: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: colors.screenBg,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 15
    },

    sequenceText: {
        fontSize: 15,
        fontFamily: "Poppins-SemiBold",
        color: colors.lightBlack
    },

    vipBadge: {
        position: "absolute",
        top: 0,
        left: 14,
        width: 20,
        height: 20,
        resizeMode: "contain"
    },

    rightContent: {
        flex: 1,
        marginLeft: 12
    },

    titleRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },

    title: {
        fontSize: 18,
        color: colors.lightBlack,
        fontFamily: "Poppins-SemiBold",
        marginTop: 15,
        lineHeight: 22
    },

    star: {
        width: 20,
        height: 20,
        marginLeft: 4
    },

    timer: {
        fontSize: 18,
        color: colors.lightBlack,
        fontFamily: "Poppins-SemiBold",
        marginTop: 18,
        marginRight: 16
    },

    subtitle: {
        fontSize: 18,
        color: colors.lightBlack,
        fontFamily: "Poppins-Medium",
        lineHeight: 18,
    },

    orderNumber: {
        fontSize: 20,
        marginTop: 8,
        lineHeight: 20,
        color: colors.lightGrey,
        fontFamily: "Poppins-Regular"
    },

    divider: {
        height: 1,
        backgroundColor: colors.screenBg,
        marginVertical: 4
    },

    notes: {
        fontSize: 18,
        fontWeight: "300",
        lineHeight: 25,
        color: colors.lightGrey,
        fontFamily: "Poppins-Regular",
    },
});
