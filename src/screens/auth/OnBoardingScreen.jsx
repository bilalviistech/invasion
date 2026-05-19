import React from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    Dimensions,
    StatusBar,
    TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const OnBoardingScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            {/* Background Desert Image */}
            <Image
                source={require('../../assets/images/desert.jpg')}
                style={styles.background}
                resizeMode="cover"
            />

            {/* Dark Overlay */}
            <View style={styles.overlay} />

            <View style={styles.content}>
                    {/* Title */}
                <Text style={styles.title}>Invasion UTV</Text>
                <View style={styles.underline} />

                {/* Subtitle */}
                <Text style={styles.subtitle}>
                    Offline Navigation, Stay on track, Stay safe.
                </Text>

                {/* Phone Mockup */}
                <View style={styles.phoneWrapper}>
                    <Image
                        source={require('../../assets/images/handPhone.png')} // yeh wali image jo tumne bheji thi
                        style={{
                            width: '100%', height: '80%', position: 'absolute',
                            bottom: 20
                        }}
                    />
                    <TouchableOpacity style={styles.enterButton} activeOpacity={0.85} onPress={() => navigation.navigate('Event')}>
                        <Text style={styles.enterButtonText}>Enter Event</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    background: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    overlay: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    content: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 50,
    },
    title: {
        fontSize: 48,
        fontFamily: 'Poppins-SemiBold',
        color: '#FFFFFF',
        letterSpacing: 1.5,
    },
    underline: {
        width: '80%',
        height: 2,
        backgroundColor: '#FFFFFF',
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 16.5,
        color: '#E0E0E0',
        textAlign: 'center',
        lineHeight: 26,
        marginBottom: 40,
        fontFamily: 'Poppins-Light',
    },
    phoneWrapper: {
        width: width * 0.78,
        height: height * 0.68,
        marginBottom: 40,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 25 },
        shadowOpacity: 0.7,
        shadowRadius: 35,
        elevation: 25,
    },
    phoneFrame: {
        width: '100%',
        height: '100%',
    },
    mapOverlay: {
        position: 'absolute',
        top: '9%',
        left: '6%',
        right: '6%',
        bottom: '12%',
        borderRadius: 38,
        overflow: 'hidden',
    },
    mapImage: {
        width: '100%',
        height: '100%',
    },
    enterButton: {
        backgroundColor: '#13A9FF',
        height: 62,
        borderRadius: 15,
        position: 'absolute',
        bottom: 40,
        left: 0,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        shadowOpacity: 0.4,
        shadowRadius: 15,
        elevation: 10,
        shadowColor: '#13A9FF',
        shadowOffset: { width: 0, height: 8 },
    },
    enterButtonText: {
        color: '#fff',
        fontSize: 19,
        fontWeight: '600',
    },
});

export default OnBoardingScreen;