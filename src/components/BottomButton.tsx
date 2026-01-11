import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";
import colors from "../assets/colors";

type CustomButtonProps = {
    title: string;
    onPress: () => void;
    style?: ViewStyle | ViewStyle[];
}

function CustomButton(props: CustomButtonProps): React.JSX.Element {
    return (
        <Pressable onPress={props.onPress} style={[style.customButton, props.style]}>
            <Text style={style.btnText}>{props.title}</Text>
        </Pressable>
    );
};

const style = StyleSheet.create({
    customButton: {
        backgroundColor: colors.greenBg,
        borderRadius:18,
        padding:5
    },

    btnText: {
        color:colors.btnTextColor,
        textAlign:'center',
        fontSize:18,
        fontFamily:'Poppins-Medium'
    }
});

export default CustomButton;