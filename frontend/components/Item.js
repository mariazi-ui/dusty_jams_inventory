/**
 * I Marita Aziga, 000368577 certify that this material is my original work.
 * No other person's work has been used without due acknowledgement. I have not
 * made my work available to anyone else.
 */

import { useState } from "react";
import { 
    View,
    TouchableOpacity,
    StyleSheet 
} from "react-native";
import { Text } from "react-native-paper";

import Details from "./Details";

export default function Item({id, item_id, item_description, category, quantity, price, onEdit, onDelete}) {
    const [visible, setVisible] = useState(false);
    const showDetails = () => setVisible(!visible);

    return (
        <View>
            <TouchableOpacity onPress={showDetails} style={styles.container}>
                <Text variant="bodyLarge">
                    {id}
                </Text>
                <Text variant="bodyLarge">
                    {item_description}
                </Text>
                <Text variant="bodyLarge" style={styles.price}>
                    ${price}
                </Text>
            </TouchableOpacity>
            {visible && (
                <Details
                    id={id}
                    item_id={item_id}
                    item_description={item_description}
                    category={category}
                    quantity={quantity}
                    price={price}
                    onEdit={() => onEdit({id,item_id,item_description,category,quantity,price})}
                    onDelete={() => onDelete(id)}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 30,
        padding: 12,
        backgroundColor: "#fefefe",
        borderBottomWidth: 2,
        borderColor:"#6082B6",
    },
    price: {
        marginLeft: 'auto'
    }
})