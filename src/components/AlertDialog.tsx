import { Alert } from "react-native";

export type AlertDialogProps = {
    title: string,
    message: string,
    onPress: () => void
}
export const AlertDialog = (props: AlertDialogProps) => {
    Alert.alert(
        props.title,
        props.message,
        [
            {
                text: 'OK',
                onPress: props.onPress,
            },
        ],
        { cancelable: false }
    );
};