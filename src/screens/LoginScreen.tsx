import { ActivityIndicator, Platform, StatusBar, StyleSheet, Text, View } from "react-native";
import { LoginProps } from "../types/navigationTypes";
import CustomTextField from "../components/CustomTextField";
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "../components/BottomButton";
import { loginUser } from "../service/loginService";
import { AlertDialog } from "../components/AlertDialog";
import { setStoreName, setToken } from "../service/localStorageManager";
import colors from "../assets/colors";
import { Keyboard } from "react-native";
import { CommonActions } from "@react-navigation/native";

const Container: any = Platform.OS === "ios" ? SafeAreaView : View;

function LoginScreen({ navigation }: LoginProps): React.JSX.Element {
    const [userName, setUserName] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const login = async () => {
        Keyboard.dismiss();
        if (!userName.trim() || !password.trim()) {
            AlertDialog({
                title: "Validation Error",
                message: "Username and password cannot be empty.",
                onPress() { },
            });
            return;
        }

        try {
            setIsLoading(true);
            const data = await loginUser(userName, password);
            if (data?.token) {
                setToken(data.token)
                setStoreName(data.fullName)
                navigation.dispatch(
                    CommonActions.reset({
                        index: 0,
                        routes: [{ name: "ActiveOrdersScreen" }],
                    })
                );

            }
            else {
                AlertDialog({
                    title: "Error", message: data.message, onPress() {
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
            setIsLoading(false);
        }

    }

    return (
        <Container style={style.container}>
            <StatusBar
                barStyle="light-content"
            />
            <View style={style.header}></View>
            <Text style={style.headerText}>Enter your username and password.</Text>
            <CustomTextField placeholder="Username" value={userName} isPassword={false} onValueChange={setUserName} style={style.inputField} />
            <CustomTextField placeholder="Password." value={password} isPassword={true} onValueChange={setPassword} style={style.inputField} />
            <CustomButton title="Next" onPress={login} style={style.nextButton} />
            {isLoading ?
                <View style={style.loadingOverlay}>
                    <ActivityIndicator size="large" color={colors.btnTextColor} />
                </View>
                : null
            }

        </Container>
    );
}

const style = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.screenBg
    },

    header: {
        backgroundColor: colors.greenBg,
        height: Platform.select({
            ios: 50,
            android: (StatusBar.currentHeight || 0) + 50,
        })
    },

    headerText: {
        color: colors.lightBlack,
        fontSize: 22,
        fontFamily: 'Poppins-SemiBold',
        marginTop: 40,
        marginLeft: 20,
        marginRight: 20
    },

    loadingOverlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.3)",
        justifyContent: "center",
        alignItems: "center"
    },

    inputField: {
        marginTop: 20,
        marginLeft: 20,
        marginRight: 20
    },

    nextButton: {
        marginTop: 50,
        alignSelf: 'center',
        paddingHorizontal: 50
    }
});

export default LoginScreen;