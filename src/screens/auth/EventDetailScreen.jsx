import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

const {width} = Dimensions.get('window');

const EventDetailScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <ScrollView showsVerticalScrollIndicator={false}>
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

        {/* Size */}
        <Text style={styles.sizeText}>120 MB</Text>

        {/* About Section */}
        <View style={styles.aboutContainer}>
          <Text style={styles.aboutTitle}>About this event</Text>
          <Text style={styles.description}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s,
          </Text>
        </View>
      </ScrollView>

      {/* Continue Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity style={styles.continueButton} onPress={() => navigation.navigate('EventDownloadScreen')}>
          <Text style={styles.continueText}>Continue</Text>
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
    marginVertical: 10,
  },
  sizeText: {
    fontSize: 14,
    color: '#000000',
    marginLeft: 20,
    marginTop: 10,
    marginBottom: 5,
    fontFamily: 'Poppins-Light'
  },
  aboutContainer: {
    paddingHorizontal: 20,
  },
  aboutTitle: {
    fontSize: 20,
    color: '#000',
    marginBottom: 12,
    fontFamily: 'Poppins-SemiBold'
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444',
    fontFamily: 'Poppins-Regular'
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  continueButton: {
    backgroundColor: '#13A9FF',
    height: 58,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default EventDetailScreen;