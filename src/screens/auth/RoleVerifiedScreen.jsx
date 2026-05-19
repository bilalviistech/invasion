import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RoleVerifiedScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.content}>
        <Text style={styles.mainTitle}>You’re all set</Text>
        <Text style={styles.subtitle}>
          Congratulations! Your role has been verified.
        </Text>

        {/* Green Check Circle */}
        <View style={styles.checkContainer}>
            <Image source={require('../../assets/icons/success.png')} style={styles.eventImage} />
        </View>

        {/* Role Info */}
        <Text style={styles.roleTitle}>Role: Rider</Text>
        <Text style={styles.eventName}>Desert Trail 2025</Text>
      </View>

      {/* Go to Map Button */}
      <View style={styles.bottomContainer}>
        {/* onPress={() => navigation.navigate('EventDetailScreen')}> */}
        <TouchableOpacity
          style={styles.goButton}
          onPress={() => {
            // Navigation to Map Screen (aap baad mein add kar sakte hain)
            // navigation.navigate('Map');
            console.log('Going to Map...');
            navigation.navigate('ReportIncidentScreen');
          }}>
          <Text style={styles.goButtonText}>Go to Map</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    // alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  mainTitle: {
    fontSize: 32,
    fontFamily: 'Poppins-Bold',
    color: '#000',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 50,
    fontFamily: 'Poppins-Light',
  },
  checkContainer: {
    marginBottom: 10,
    alignItems: 'center'
  },
  eventImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  roleTitle: {
    fontSize: 26,
    fontFamily: 'Poppins-Bold',
    color: '#000',
    marginBottom: 5,
    textAlign: 'center',
  },
  eventName: {
    fontSize: 17,
    color: '#666',
    marginBottom: 10,
    textAlign: 'center',
    fontFamily: 'Poppins-Light',
  },
  bottomContainer: {
    paddingHorizontal: 25,
  },
  goButton: {
    backgroundColor: '#4CD964',
    height: 62,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  goButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default RoleVerifiedScreen;