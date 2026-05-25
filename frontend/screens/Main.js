/**
 * I Marita Aziga, 000368577 certify that this material is my original work.
 * No other person's work has been used without due acknowledgement. I have not
 * made my work available to anyone else.
 */

import { useState, useCallback } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";
import { Text } from "react-native-paper";
import axios from "axios";

import List from "../components/List";
import DeleteButton from "../components/DeleteButton";
import SaveButton from "../components/SaveButton";
import AddButton from "../components/AddButton";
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

export default function Main() {
    const [inventory, setInventory] = useState([]);
    const [visible, isVisible] = useState(false);
    const [status, setStatus] = useState('');
    const [message, setMessage] = useState('');

    const navigation = useNavigation();

    const showStatus = (status, message) => {
        setStatus(status);
        setMessage(message);
        isVisible(true);
    }

    const loadInventory = async () => {
        try {
            const res = await api.get("/api");
            setInventory(res.data || []);
        } catch (error) {
            showStatus('error', `Failed to load inventory.\n${error}`);
        }
    }

    useFocusEffect(
        useCallback(() => {
            loadInventory();
        },[])
    );

    const deleteInventory = async () => {
        try {
            await api.delete('/api');
            setInventory([]);
            showStatus('success', 'Inventory Has been cleared.');
        } catch (error) {
            showStatus('error', `Failed to clear inventory.\n${error}`);
        }
    }

    const saveInventory = async (updatedInventory) => {
        try {
            await api.put('/api', { inventory: updatedInventory });
            setInventory(updatedInventory);

            showStatus('success', 'Inventory Has been saved.')
        } catch (error) {
            showStatus('error', `Failed to save inventory.\n${error}`);
        }
    }

    const deleteItem = async (id) => {
        try {
            await api.delete(`/api/${id}`);
            setInventory(prev => prev.filter(item => item.id !== id));
            showStatus('success', 'Item has been successfully deleted.');
        } catch (error) {
            showStatus('error', `Unable to delete this item.\n${error}`);
        }
    }


    const handleAddItem = () => {
        return navigation.navigate('AddItem');
    }

    const handleEditItem = (item) => {
        return navigation.navigate('EditItem', { item })
    }

    return (
        <>
            {status !== 'error' || inventory.length > 0 ? (
                <View style={styles.container}>
                    <View style={styles.bar}>
                        <AddButton
                            onPress={handleAddItem}
                        />
                        <SaveButton 
                            onPress={() => saveInventory(inventory)}
                        />
                        <DeleteButton
                            onPress={deleteInventory}
                        />
                    </View>
                    <View style={styles.scroll}>
                        <List
                            collection={inventory}
                            editItem={handleEditItem}
                            deleteItem={deleteItem} 
                        />
                    </View>
                </View>
            ) : (
                <View style={styles.container}>
                    <View style={styles.error}>
                        <MaterialIcons
                            name='sentiment-very-dissatisfied'
                            color="#fefefe"
                            size={76} 
                        />
                        <Text variant="bodyLarge" style={styles.null}>EMPTY</Text>
                    </View>
                </View>
            )}

            <StatusModal
                status={status}
                message={message}
                visible={visible}
                onClose={() => isVisible(false)}
            />
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor:"#A7C7E7"
    }, 
    bar: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        padding: 12
    },
    error: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 180,
    },
    null: {
        color: "#fefefe"
    }
});

