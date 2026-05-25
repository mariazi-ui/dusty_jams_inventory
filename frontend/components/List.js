/**
 * I Marita Aziga, 000368577 certify that this material is my original work.
 * No other person's work has been used without due acknowledgement. I have not
 * made my work available to anyone else.
 */

import { FlatList, StyleSheet } from "react-native";
import Item from "./Item";

export default function List({collection, editItem, deleteItem}) {
    return (
        <FlatList
            data={collection}
            keyExtractor={(item) => item.id.toString()} 
            style={styles.container}
            initialNumToRender={10}
            renderItem={({item}) => (
                <Item
                    id={item.id}
                    item_id={item.item_id}
                    item_description={item.item_description}
                    category={item.category}
                    quantity={item.quantity}
                    price={item.price}
                    onEdit={editItem}
                    onDelete={deleteItem}
                />
            )}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        borderRadius: 5
    }
})

