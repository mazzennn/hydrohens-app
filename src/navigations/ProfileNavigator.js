import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {Profile} from '../screens'; // Adjust the import according to your file structure
import {ROUTES} from '../constants';
import EditProfile from '../screens/home/EditProfile';
const Stack = createStackNavigator();

function ProfileNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
      initialRouteName={ROUTES.PROFILE}>
      <Stack.Screen name={ROUTES.PROFILE} component={Profile} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
    </Stack.Navigator>
  );
}

export default ProfileNavigator;
