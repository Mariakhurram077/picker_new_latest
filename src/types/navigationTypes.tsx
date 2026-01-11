import { NativeStackScreenProps } from "@react-navigation/native-stack";

export type RootStackParamList = {
    LoginScreen: undefined;
    ActiveOrdersScreen: undefined;
    ProcessOrderScreen: {
        orderId: string;
        eta: number;
        sequenceNumber: number;
        orderSequence: string;
        customerName: string;
        phoneNumber: string;
        createdOn: number;
    };
    CameraScreen: { itemId: string, mode: string };
}

export type LoginProps = NativeStackScreenProps<RootStackParamList, "LoginScreen">;
export type ActiveOrdersProps = NativeStackScreenProps<RootStackParamList, "ActiveOrdersScreen">;
export type ProcessOrderProps = NativeStackScreenProps<RootStackParamList, "ProcessOrderScreen">;
export type CameraScreenProps = NativeStackScreenProps<RootStackParamList, "CameraScreen">;

