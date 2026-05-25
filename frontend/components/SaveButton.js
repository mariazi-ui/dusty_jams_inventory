/**
 * I Marita Aziga, 000368577 certify that this material is my original work.
 * No other person's work has been used without due acknowledgement. I have not
 * made my work available to anyone else.
 */

import { StyleSheet } from "react-native";
import { Text, TouchableRipple } from "react-native-paper";

export default function SaveButton({onPress}) {
    return (
        <TouchableRipple onPress={onPress} style={styles.button}>
            <Text variant='bodyLarge' style={styles.text}>Save</Text>
        </TouchableRipple>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: "#248c54",
        padding:10,
        borderRadius: 5,
        borderColor: "#248c54"
    },
    text: {
        color: "#fefefe",
    }
});