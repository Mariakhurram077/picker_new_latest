import { StyleSheet, TextInput, TextStyle } from "react-native";
import colors from "../assets/colors";

type CustomTextInputProps = {
    placeholder: string;
    isPassword?: boolean;
    value: string,
    onValueChange?: (text: string) => void;
    style?: TextStyle | TextStyle[];
}

function CustomTextField(props: CustomTextInputProps): React.JSX.Element {
    return (
        <TextInput style={[styles.textInput, props.style]}
            placeholder={props.placeholder}
            placeholderTextColor={"light-grey"}
            value={props.value}
            onChangeText={props.onValueChange}
            secureTextEntry={props.isPassword}
        />
    );
};

const styles = StyleSheet.create({
    textInput: {
        backgroundColor: 'white',
        borderRadius: 8,
        fontSize: 18,
        letterSpacing: 0.02,
        fontFamily: "Poppins-Regular",
        color: colors.lightBlack,
        paddingStart:12
    }
});

export default CustomTextField;