/**
 * I Marita Aziga, 000368577 certify that this material is my original work.
 * No other person's work has been used without due acknowledgement. I have not
 * made my work available to anyone else.
 */

import { 
    View,
    TouchableOpacity,
    StyleSheet
} from "react-native";
import {
    Text
} from "react-native-paper";
import { MaterialIcons } from "@expo/vector-icons";

export default function Details({item_id,item_description, category, quantity, price, onDelete, onEdit}) {
    return (
        <View style={styles.container}>
            <View>
                <Text variant="bodyLarge" style={styles.text}>{`${item_description}`}</Text>
                <Text variant="bodyMedium" style={styles.text}>{`Item Id: ${item_id}`}</Text>
                <Text variant="bodyMedium" style={styles.text}>{`Category: ${category}`}</Text>
                <Text variant="bodyMedium" style={styles.text}>{`Quantity: ${quantity}`}</Text>
                <Text variant="bodyMedium" style={styles.text}>{`Price: $${price}`}</Text>
            </View>
            <View style={styles.buttonContainer}>
                <TouchableOpacity onPress={onEdit} style={styles.button}>
                    <MaterialIcons
                        name="edit"
                        size={18}
                        color="#fefefe"
                    />
                    <Text variant="labelMedium" style={styles.text}>Edit Item</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={onDelete} style={styles.button}>
                    <MaterialIcons
                        name="close"
                        size={18}
                        color="#fefefe"
                    />
                    <Text variant="labelMedium" style={styles.text}>Delete Item</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 30,
        padding: 12,
        backgroundColor: "#6082B6",
    },
    text: {
        color: "#fefefe"
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 20
    },
    button: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    }
})