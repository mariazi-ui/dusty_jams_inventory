/**
 * I Marita Aziga, 000368577 certify that this material is my original work.
 * No other person's work has been used without due acknowledgement. I have not
 * made my work available to anyone else.
 */

import {  
    TouchableOpacity, 
    View,
    StyleSheet 
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Modal, Text } from 'react-native-paper';

export default function StatusModal({ visible, status, message, onClose }) {
    return (
        <Modal
            visible={visible}
        >
            <View style={styles.overlay}>
                {status === 'success' ? (
                    <View style={styles.modal}>
                        <MaterialIcons 
                            name='check-circle'
                            color="#50C878"
                            size={76}
                        />
                        <Text variant="headlineMedium" style={styles.text}>Success!</Text>
                        <Text variant="bodyMedium" style={styles.text}>{message}</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Text style={styles.buttonText}>Go back</Text>
                        </TouchableOpacity>
                    </View>
                ):(
                    <View style={styles.modal}>
                        <MaterialIcons
                            name='error'
                            color="#DC143C"
                            size={76} 
                        />
                        <Text variant="headlineMedium" style={styles.text}>Error!</Text>
                        <Text variant="bodyMedium" style={styles.text}>{message}</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Text style={styles.buttonText}>Go back</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    }, 
    modal: {
        backgroundColor: "#fefefe",
        padding: 25,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
    },
    btnContainer: {
        marginTop: 8,
    },
    text: {
        marginTop: 8,
        color:'#36454F'
    },
    buttonText: {
        marginTop: 12,
    }
});