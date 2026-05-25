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
import { TextInput, Text } from "react-native-paper";
import axios from "axios";

import StatusModal from "../components/StatusModal";

const hostName = "127.0.0.1";
const port = 3001;

/**
 * Creates an axios instance.
 */
const api = axios.create({
  baseURL: `http://${hostName}:${port}`,
  timeout: 5000
});

export default function AddItem({ navigation }) {
    const [itemId, setItemId] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [quantity, setQuantity] = useState('');
    const [price, setPrice] = useState('');
    const [visible, isVisible] = useState(false);
    const [status, setStatus] = useState('');
    const [message, setMessage] = useState('');


    const showStatus = (status, message) => {
        setStatus(status);
        setMessage(message);
        isVisible(true);
    }

    const handleAppend = async () => {
        try {
            if (!itemId || !description || !category || !quantity || !price) {
                showStatus("error", `Fields can not be empty. Please try again...`);
            } else {
                await api.post('/api', {
                    item_id: itemId,
                    item_description: description,
                    category,
                    quantity,
                    price
                });

                showStatus("success", "The new item has been added to the inventory, successfully.");
                navigation.goBack();
            }
        } catch (error) {
            showStatus("error", `Unable to add item to the inventory. ${error}`);
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <TextInput
                    label="Item ID"
                    value={itemId}
                    onChangeText={itemId => setItemId(itemId)}
                    autoFocus={true}
                    mode="outlined"
                    outlineStyle={{ borderWidth: 2 }}
                    outlineColor="#6082B6"
                    activeOutlineColor="#0474c4"
                    style={styles.input}
                />
                <TextInput
                    label="Description"
                    value={description}
                    onChangeText={description => setDescription(description)}
                    autoFocus={true}
                    mode="outlined"
                    outlineStyle={{ borderWidth: 2 }}
                    outlineColor="#6082B6"
                    activeOutlineColor="#0474c4"
                    style={styles.input}
                />
                <TextInput
                    label="Category"
                    value={category}
                    onChangeText={category => setCategory(category)}
                    autoFocus={true}
                    mode="outlined"
                    outlineStyle={{ borderWidth: 2 }}
                    outlineColor="#6082B6"
                    activeOutlineColor="#0474c4"
                    style={styles.input}
                />
                <TextInput
                    label="Quantity"
                    value={quantity}
                    onChangeText={quantity => setQuantity(quantity)}
                    autoFocus={true}
                    mode="outlined"
                    outlineStyle={{ borderWidth: 2 }}
                    outlineColor="#6082B6"
                    activeOutlineColor="#0474c4"
                    style={styles.input}
                />
                <TextInput
                    label="Price"
                    value={price}
                    onChangeText={price => setPrice(price)}
                    autoFocus={true}
                    mode="outlined"
                    outlineStyle={{ borderWidth: 2 }}
                    outlineColor="#6082B6"
                    activeOutlineColor="#0474c4"
                    style={styles.input}
                />
            </View>
            <View style={styles.buttonContainer}>
                <TouchableOpacity onPress={handleAppend} style={styles.button}>
                    <Text variant='bodyLarge' style={styles.text}>Add Item</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.cancelButton}>
                    <Text variant='bodyLarge' style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
            </View>

            <StatusModal
                status={status}
                message={message}
                visible={visible}
                onClose={() => isVisible(false)}
            />        
        </View>
    );  
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor:"#A7C7E7"    
    }, 
    content: {
        padding: 12,
        flex: 1
    }, 
    input: {
        marginBottom: 12,
        backgroundColor:"#A7C7E7"
    },
    buttonContainer: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        padding: 12
    },
    button: {
        backgroundColor: '#0474c4',
        padding:10,
        borderRadius: 10,
        borderColor: '#0474c4'
    },
    cancelButton: {
        padding:10,
    },
    cancelText: {
        color: "#fefefe",
    },
    text: {
        color: "#fefefe",
    }
});