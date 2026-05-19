import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StatusBar,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const incidentTypes = [
  { id: '1', title: 'Medical', icon: require('../../assets/icons/medical.png') },
  { id: '2', title: 'Mechanical', icon: require('../../assets/icons/mechanic.png') },
  { id: '3', title: 'Accident', icon: require('../../assets/icons/accident.png') },
  { id: '4', title: 'Stuck', icon: require('../../assets/icons/stuck.png') },
  { id: '5', title: 'Warning', icon: require('../../assets/icons/warning.png') },
  { id: '6', title: 'Other', icon: require('../../assets/icons/other.png') },
];

const ReportIncidentScreen = ({ navigation }) => {
  const [selectedType, setSelectedType] = useState(null);
  const [note, setNote] = useState('');
  const [error, setError] = useState(false)

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={28} color="#000" />
          </TouchableOpacity>
          <Text style={styles.title}>Report Incident</Text>
        </View>

        <Text style={styles.subtitle}>Select Incident Type</Text>

        {/* Incident Types Grid */}
        <View style={styles.grid}>
          {incidentTypes.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.card,
                selectedType === item.id && styles.selectedCard,
              ]}
              onPress={() => setSelectedType(item.id)}
              activeOpacity={0.8}>
              <Image source={item.icon} style={styles.icon} />
              <Text style={styles.cardTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Add Note */}
        <View style={styles.noteContainer}>
          <Text style={styles.noteTitle}>Add Note (Optional)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Type here..."
            placeholderTextColor="#999"
            multiline
            value={note}
            onChangeText={(text) => {
              setNote(text);
              setError(false)
            }}
          />
          {
            error && (
              <Text style={{ color: "red" }}>Addt note must be filled.</Text>
            )
          }
        </View>
      </ScrollView>

      {/* Send Report Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[styles.sendButton, !selectedType && styles.disabledButton]}
          disabled={!selectedType}
          onPress={() => {
            if (!note) {
              setError(true)
            }
            else if (selectedType) {
              alert('Report Sent Successfully!');
              navigation.navigate('Onboarding');
            }
          }}>
          <Text style={styles.sendButtonText}>Send Report</Text>
        </TouchableOpacity>

        <Text style={styles.autoSendText}>
          Will be auto-sent when online
        </Text>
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
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginLeft: 20,
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  card: {
    width: (width - 55) / 2,
    backgroundColor: '#EFEFEF',
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  selectedCard: {
    borderColor: '#00A8FF',
    backgroundColor: '#F0F9FF',
  },
  icon: {
    width: 30,
    height: 30,
    marginBottom: 10,
    tintColor: '#333',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
  noteContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  noteTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
    marginBottom: 8,
  },
  textInput: {
    borderRadius: 12,
    padding: 15,
    height: 110,
    textAlignVertical: 'top',
    fontSize: 16,
    borderWidth: 0.5,
    borderColor: "#727272"
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  sendButton: {
    backgroundColor: '#13A9FF',
    height: 58,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderRadius: 15,
  },
  disabledButton: {
    backgroundColor: '#B0E0FF',
  },
  sendButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  autoSendText: {
    textAlign: 'center',
    color: '#888',
    fontSize: 14,
  },
});

export default ReportIncidentScreen;