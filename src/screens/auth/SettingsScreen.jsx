import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { SafeAreaView as SafeArea } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Octicons from 'react-native-vector-icons/Octicons';

const settingsOptions = [
    {
        id: 1,
        title: 'Event info',
        icon: <Feather name="info" size={24} color="#333" />,
        lineBr: true
    },
    {
        id: 2,
        title: 'Downloaded maps',
        icon: <Feather name="download" size={24} color="#333" />,
        lineBr: false
    },
    {
        id: 3,
        title: 'Synced reports',
        icon: <MaterialIcons name="sync" size={24} color="#333" />,
        lineBr: true
    },
    {
        id: 4,
        title: 'App Settings',
        icon: <FontAwesome name="gear" size={24} color="#333" />,
        lineBr: false
    },
    {
        id: 5,
        title: 'Help & Support',
        icon: <Octicons name="question" size={24} color="#333" />,
        lineBr: false
    },
    {
        id: 6,
        title: 'About',
        icon: <FontAwesome name="pause-circle" size={24} color="#333" />,
        lineBr: false
    },
];

const SettingsScreen = ({ navigation }) => {
    return (
        <SafeArea style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={28} color="#000" />
                </TouchableOpacity>
                <Text style={styles.title}>Settings</Text>
            </View>

            {/* Settings List */}
            <View style={styles.listContainer}>
                {settingsOptions.map((item, index) => (
                    <>
                        <TouchableOpacity
                            key={item.id}
                            style={styles.option}
                            onPress={() => {
                                console.log(`${item.title} clicked`);
                            }}>
                            <View style={styles.iconContainer}>{item.icon}</View>
                            <Text style={styles.optionText}>{item.title}</Text>
                            <Ionicons name="chevron-forward" size={20} color="#999" />
                        </TouchableOpacity>
                        {
                            item.lineBr && (
                                <View style={styles.underline} />
                            )
                        }
                    </>
                ))}
            </View>
        </SafeArea>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 28,
        color: '#000',
        fontFamily: 'Poppins-Bold'
    },
    listContainer: {
        marginTop: 10,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 18,
        paddingHorizontal: 20,
        // borderBottomWidth: 1,
        // borderBottomColor: '#F0F0F0',
    },
    iconContainer: {
        alignItems: 'center',
        backgroundColor: "#45454526",
        padding: 10,
        borderRadius: 10,
    },
    optionText: {
        flex: 1,
        fontSize: 17,
        marginLeft: 10,
        fontFamily: "Poppins-Light"
    },
    underline: {
        width: '100%',
        height: 2,
        borderBottomWidth: 1,
        borderBottomColor: '#C5C5C5',
        marginBottom: 16,
    },
});

export default SettingsScreen;