import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {Profile} from '../screens'; // Adjust the import according to your file structure
import {ROUTES} from '../constants';
import EditProfile from '../screens/home/EditProfile';
import { ProfileProvider } from '../screens/home/ProfileContext';
const Stack = createStackNavigator();

function ProfileNavigator() {
  return (
    <ProfileProvider>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName={ROUTES.PROFILE}>
        <Stack.Screen name={ROUTES.PROFILE} component={Profile} />
        <Stack.Screen name="EditProfile" component={EditProfile} />
      </Stack.Navigator>
    </ProfileProvider>
  );
}

export default ProfileNavigator;
