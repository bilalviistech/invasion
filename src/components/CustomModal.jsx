import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import EvilIcons from 'react-native-vector-icons/EvilIcons';

const CustomModal = ({
    visible,
    onClose,
    onConfirm,
    title = "Delete File",
    message = "Are you sure you want to delete this map?",
    confirmText = "Delete",
}) => {
    if (!visible) return null;

    return (
        <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
                <View style={styles.actionBtn}>
                    <EvilIcons name="trash" size={35} color="#fff" />

                </View>

                <Text style={styles.modalTitle}>{title}</Text>
                <Text style={styles.modalMessage}>{message}</Text>

                <View style={styles.modalButtons}>
                    <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
                        <Text style={styles.cancelBtnText}>Cancel</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.deleteBtn} onPress={onConfirm}>
                        <Text style={styles.deleteBtnText}>{confirmText}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    modalContainer: {
        width: '85%',
        backgroundColor: '#fff',
        borderRadius: 10,
        paddingVertical: 25,
        paddingHorizontal: 15,
        alignItems: 'center',
    },
    actionBtn: {
        backgroundColor: '#F44336',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalTitle: {
        fontSize: 22,
        fontFamily: 'Poppins-Bold',
        marginVertical: 10,
        textAlign: 'center',
    },
    modalMessage: {
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 25,
        lineHeight: 22,
        fontFamily: 'Poppins-Light',
    },
    modalButtons: {
        flexDirection: 'row',
        width: '80%',
        gap: 12,
    },
    cancelBtn: {
        flex: 1,
        backgroundColor: '#F0F0F0',
        paddingVertical: 8,
        borderRadius: 5,
        alignItems: 'center',
    },
    deleteBtn: {
        flex: 1,
        backgroundColor: '#FF3B30',
        paddingVertical: 8,
        borderRadius: 5,
        alignItems: 'center',
    },
    cancelBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
    },
    deleteBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#fff',
    },
});

export default CustomModal;