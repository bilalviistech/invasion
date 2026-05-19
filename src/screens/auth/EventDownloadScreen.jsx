import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
  StatusBar,
  ProgressBarAndroid, // Android ke liye (ya ProgressViewIOS)
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';


const { width } = Dimensions.get('window');

const EventDownloadScreen = ({ navigation }) => {
  const [progress, setProgress] = useState(0.708); // 85/120 ≈ 70.8%

  // Optional: Real-time progress simulation (demo ke liye)
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setProgress(prev => Math.min(prev + 0.05, 1));
  //   }, 800);
  //   return () => clearInterval(interval);
  // }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#000" />

        </TouchableOpacity>
        <Text style={styles.title}>Desert Rally</Text>
      </View>

      {/* Main Image */}
      <Image
        source={require('../../assets/images/eventDetail.jpg')}
        style={styles.mainImage}
        resizeMode="cover"
      />

      {/* Downloading Text */}
      <Text style={styles.downloadingText}>Downloading...</Text>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
      </View>

      {/* Progress Text */}
      <Text style={styles.progressText}>85 MB / 120 MB</Text>

      {/* Cancel Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.navigate('RoleSelectionScreen')}>
          <Text style={styles.cancelText}>Cancel</Text>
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
  header: {
    paddingHorizontal: 20,
    paddingBottom: 15,
  },
  backArrow: {
    fontSize: 28,
    fontWeight: 'bold',
    marginRight: 15,
  },
  title: {
    fontSize: 28,
    color: '#000',
    fontFamily: 'Poppins-Bold'
  },
  mainImage: {
    width: width - 40,
    height: 220,
    borderRadius: 16,
    alignSelf: 'center',
    marginVertical: 15,
  },
  downloadingText: {
    fontSize: 18,
    color: '#000',
    marginLeft: 20,
    marginTop: 10,
    fontFamily: 'Poppins-SemiBold'
  },
  progressContainer: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginHorizontal: 20,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#00A8FF',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 16,
    color: '#666',
    marginLeft: 20,
    marginTop: 8,
    fontFamily: 'Poppins-Light'
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
  },
  cancelButton: {
    backgroundColor: '#13A9FF',
    height: 58,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cancelText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default EventDownloadScreen;