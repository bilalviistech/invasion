import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import CustomModal from '../../components/CustomModal';

const events = [
  { id: '1', title: 'Desert Rally', size: '120 MB', image: require('../../assets/images/event1.jpg') },
  { id: '2', title: 'Desert Rally', size: '120 MB', image: require('../../assets/images/event2.jpg') },
  { id: '3', title: 'Desert Rally', size: '120 MB', image: require('../../assets/images/event3.jpg') },
  { id: '4', title: 'Desert Rally', size: '120 MB', image: require('../../assets/images/event4.jpg') },
];

const EventScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('available');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleDeletePress = (item) => {
    setSelectedEvent(item);
    setModalVisible(true);
  };

  const confirmDelete = () => {
    console.log('Deleted:', selectedEvent?.title);
    alert('Deleted', `${selectedEvent?.title} has been deleted.`);
    setModalVisible(false);
  };

  const renderEvent = ({ item }) => (
    <View style={styles.eventCard}>
      <Image source={item.image} style={styles.eventImage} />
      <View style={styles.eventInfo}>
        <Text style={styles.eventTitle}>{item.title}</Text>
        <Text style={styles.eventSize}>{item.size}</Text>
      </View>

      <TouchableOpacity
        style={styles.actionBtn}
        onPress={() => {
          if (activeTab === 'available') {
            navigation.navigate('EventDetailScreen');
          } else {
            console.log('Delete event:', item.id);
            handleDeletePress(item);
            // Yahan aap confirm dialog add kar sakte hain
          }
        }}>
        {activeTab === 'available' ? (
          <AntDesign name="download" size={18} color="#fff" />
        ) : (
          <EvilIcons name="trash" size={22} color="#fff" />
        )}
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Event</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'available' && styles.activeTab]}
          onPress={() => setActiveTab('available')}>
          <Text style={[styles.tabText, activeTab === 'available' && styles.activeTabText]}>
            Available
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'download' && styles.activeTab]}
          onPress={() => setActiveTab('download')}>
          <Text style={[styles.tabText, activeTab === 'download' && styles.activeTabText]}>
            Download
          </Text>
        </TouchableOpacity>
      </View>

      {/* Event List */}
      <FlatList
        data={events}
        renderItem={renderEvent}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />

      {/* Continue Button - Only show in Available Tab */}
      {activeTab === 'available' && (
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => navigation.navigate('EventDetailScreen')}>
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Reusable Modal */}
      <CustomModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onConfirm={confirmDelete}
        title="Delete File"
        // message={`Are you sure you want to delete "${selectedEvent?.title}"?`}
        message={`Are you sure you want to delete this map?`}
        confirmText="Delete"
      />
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
  title: {
    fontSize: 28,
    color: '#000',
    fontFamily: 'Poppins-Bold'
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#CCCCCC',
    marginHorizontal: 5,
  },
  activeTab: {
    backgroundColor: '#13A9FF',
    borderColor: '#13A9FF',
  },
  tabText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 16,
  },
  activeTabText: {
    color: '#fff',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F8F8',
    borderRadius: 16,
    padding: 8,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  eventImage: {
    width: 90,
    height: 90,
    borderRadius: 12,
  },
  eventInfo: {
    flex: 1,
    marginLeft: 15,
  },
  eventTitle: { //
    fontSize: 18,
    fontFamily: 'Poppins-Medium',
    color: '#000',
    marginBottom: 4,
  },
  eventSize: {
    fontSize: 15,
    color: '#666',
  },
  actionBtn: {
    backgroundColor: '#F44336',
    padding: 4,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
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
    fontSize: 18,
    fontWeight: '600',
  },
});

export default EventScreen;