import { StyleSheet } from "react-native";
import { Text, TouchableRipple } from "react-native-paper";

export default function DeleteButton({onPress}) {
    return (
        <TouchableRipple onPress={onPress} style={styles.button}>
            <Text variant='bodyLarge' style={styles.text}>Delete</Text>
        </TouchableRipple>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor:"#6082B6",
        padding:10,
        borderRadius: 5,
        borderColor:"#6082B6"
    },
    text: {
        color: "#fefefe",
    }
});