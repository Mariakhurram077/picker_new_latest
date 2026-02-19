import { StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";
import colors from "../assets/colors";

type CompleteOrderButtonProps = {
    title: string;
    onPress: () => void;
    style?: ViewStyle | ViewStyle[];
}

function CompleteOrderButton(props: CompleteOrderButtonProps): React.JSX.Element {
    return (
        <TouchableOpacity onPress={props.onPress} style={[style.customButton, props.style]}>
            <Text style={style.btnText}>{props.title}</Text>
        </TouchableOpacity>
    );
};

const style = StyleSheet.create({
    customButton: {
        backgroundColor: colors.greenBg,
        borderRadius: 8,
        paddingTop: 8,
        paddingBottom: 4
    },

    btnText: {
        color: colors.btnTextColor,
        textAlign: 'center',
        fontSize: 16,
        fontFamily: 'Poppins-Medium'
    }
});

export default CompleteOrderButton;