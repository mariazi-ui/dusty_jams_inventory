import { StyleSheet } from "react-native";
import { TouchableRipple } from "react-native-paper";
import { MaterialIcons } from "@expo/vector-icons";

export default function AddButton({onPress}) {
    return (
        <TouchableRipple onPress={onPress} style={styles.button}>
            <MaterialIcons 
                name="add-box"
                size={20}
                color="#fefefe"
            />
        </TouchableRipple>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#0474c4',
        padding:10,
        borderRadius: 5,
        borderColor: '#0474c4'
    },
});