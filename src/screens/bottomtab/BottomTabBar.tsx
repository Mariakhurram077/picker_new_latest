import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import React from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import colors from "../../assets/colors";
import { useProducts } from "../../context/ProductsContext";

export default function BottomTabBar({ state, navigation }: BottomTabBarProps) {
    const { items, bags } = useProducts();
    const pendingCount = items.reduce((total, item) => {
        const pendingQty = item.qty - item.scannedQty;
        return total + Math.max(pendingQty, 0);
    }, 0);
    const scannedCount = items.reduce(
        (total, item) => total + item.scannedQty,
        0
    );
    return (
        <View style={styles.wrapper}>
            <View style={styles.container}>
                {state.routes.map((route, index) => {
                    const isFocused = state.index === index
                    let count = 0;
                    if (route.name === "PENDING") {
                        count = pendingCount;
                    } else if (route.name === "SCANNED") {
                        count = scannedCount;
                    } else if (route.name === "BAGS") {
                        count = bags.length;
                    }
                    return (
                        <TouchableOpacity
                            key={route.key}
                            onPress={() => navigation.navigate(route.name)}
                            style={[styles.tab, isFocused && styles.activeTab]}
                            activeOpacity={0.8}>
                            <Text style={[styles.subtitle, isFocused && styles.activeSubTitle]}> {count} </Text>
                            <Text style={[styles.title, isFocused && styles.activeText]}>
                                {[route.name]}
                            </Text>

                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        paddingBottom: 22,
        paddingTop: 18,
    },
    container: {
        flexDirection: "row",
        backgroundColor: "#FFFFFF",
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 10
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: "center",
        justifyContent: "center"
    },
    activeTab: {
        backgroundColor: colors.greenBg
    },
    title: {
        fontSize: 16,
        color: colors.lightBlack,
        fontFamily: "Poppins-Regular"
    },
    subtitle: {
        fontSize: 30,
        color: colors.darkerGrey,
        fontWeight: 'bold',
        marginTop: 2,
        fontFamily: "Poppins-SemiBold"
    },
    activeText: {
        color: "#FFFFFF",
        fontFamily: "Poppins-Regular"
    },
    activeSubTitle: {
        color: colors.btnTextColor,
        fontFamily: "Poppins-SemiBold"
    }
});
