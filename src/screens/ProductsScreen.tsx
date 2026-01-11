import { ProcessOrderProps } from "../types/navigationTypes";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import ScannedItems from "./bottomtab/ScannedItems";
import PendingItems from "./bottomtab/PendingItems";
import BagsTab from "./bottomtab/BagsTab";
import BottomTabBar from "./bottomtab/BottomTabBar";
import { Platform, SafeAreaView, StatusBar, StyleSheet, View } from "react-native";
import colors from "../assets/colors";

const Container: any = Platform.OS === "ios" ? SafeAreaView : View;

function ProductsScreen({ navigation, route }: ProcessOrderProps) {
    const Tabs = createBottomTabNavigator();
    return (
        <Container style={style.container}>
            <StatusBar barStyle="light-content" />
            <View style={style.header}></View>
            <Tabs.Navigator tabBar={(props) => <BottomTabBar {...props} />}
                screenOptions={{ headerShown: false }}>
                <Tabs.Screen name="PENDING" component={PendingItems} />
                <Tabs.Screen name="SCANNED" component={ScannedItems} />
                <Tabs.Screen name="BAGS" component={BagsTab} />
            </Tabs.Navigator>
        </Container>
    );
}
const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.screenBg,
        paddingBottom:30
    },
    header: {
        backgroundColor: colors.greenBg,
        height: Platform.select({
            ios: 50,
            android: (StatusBar.currentHeight || 0) + 50,
        })
    },
});
export default ProductsScreen;