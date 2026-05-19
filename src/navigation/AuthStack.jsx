import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import OnBoardingScreens from '../screens/auth/OnBoardingScreen';
import EventScreen from '../screens/auth/EventScreen';
import EventDetailScreen from '../screens/auth/EventDetailScreen';
import EventDownloadScreen from '../screens/auth/EventDownloadScreen';
import RoleSelectionScreen from '../screens/auth/RoleSelectionScreen';
import EventCodeScreen from '../screens/auth/EventCodeScreen';
import RoleVerifiedScreen from '../screens/auth/RoleVerifiedScreen';
import ReportIncidentScreen from '../screens/auth/ReportIncidentScreen';
import SettingsScreen from '../screens/auth/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  const [isReady, setIsReady] = useState(false);

  return (
    <Stack.Navigator
      initialRouteName={'Onboarding'}
      screenOptions={{
        headerShown: false,
        animation: 'fade_from_bottom',
        animationDuration: 800,
        contentStyle: { backgroundColor: '#000' },
      }}>
      <Stack.Screen name="Onboarding" component={OnBoardingScreens} />
      <Stack.Screen name="Event" component={EventScreen} />
      <Stack.Screen name="EventDetailScreen" component={EventDetailScreen} />
      <Stack.Screen name="EventDownloadScreen" component={EventDownloadScreen} />
      <Stack.Screen name="RoleSelectionScreen" component={RoleSelectionScreen} />
      <Stack.Screen name="EventCodeScreen" component={EventCodeScreen} />
      <Stack.Screen name="RoleVerifiedScreen" component={RoleVerifiedScreen} />
      <Stack.Screen name="ReportIncidentScreen" component={ReportIncidentScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}