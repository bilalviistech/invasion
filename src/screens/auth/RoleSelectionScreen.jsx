import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const roles = [
  {
    id: '1',
    title: 'Group leader',
    icon: require('../../assets/icons/group.png'),
  },
  {
    id: '2',
    title: 'Rider',
    icon: require('../../assets/icons/rider.png'),
  },
  {
    id: '3',
    title: 'Staff',
    icon: require('../../assets/icons/staff.png'),
  },
  {
    id: '4',
    title: 'Medic',
    icon: require('../../assets/icons/medic.png'),
  },
];

const RoleSelectionScreen = ({ navigation }) => {
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.content}>
        <Text style={styles.mainTitle}>Select Your Role</Text>
        <Text style={styles.subtitle}>Choose your role for this event</Text>

        <View style={styles.grid}>
          {roles.map((role) => (
            <TouchableOpacity
              key={role.id}
              style={[
                styles.roleCard,
                selectedRole === role.id && styles.selectedCard,
              ]}
              onPress={() => setSelectedRole(role.id)}
              activeOpacity={0.8}>
              <Image source={role.icon} style={styles.roleIcon} />
              <Text style={styles.roleTitle}>{role.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Continue Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[styles.continueButton, !selectedRole && styles.disabledButton]}
          disabled={!selectedRole}
          onPress={() => {
            if (selectedRole) {
              // Next screen pe jaaye ga (aap bata dena konsi screen)
              console.log('Selected Role:', selectedRole);
              navigation.navigate('EventCodeScreen');
              // navigation.navigate('NextScreen');
            }
          }}>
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
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  mainTitle: {
    fontSize: 28,
    fontFamily: 'Poppins-Bold',
    color: '#000',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    fontFamily: 'Poppins-Light',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  roleCard: {
    width: (width - 50) / 2,
    backgroundColor: '#F8F8F8',
    borderRadius: 16,
    paddingVertical: 25,
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCard: {
    borderColor: '#00A8FF',
    backgroundColor: '#F0F9FF',
  },
  roleIcon: {
    width: 30,
    height: 30,
    marginBottom: 12,
    tintColor: '#333',
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    fontFamily: 'Poppins-Regular'
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  continueButton: {
    backgroundColor: '#13A9FF',
    height: 58,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#B0E0FF',
  },
  continueText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default RoleSelectionScreen;