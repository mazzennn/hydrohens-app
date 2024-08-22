import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Login, Register } from '../screens';
import { ROUTES } from '../constants';
import BottomTabNavigator from './BottomTabNavigator';
import SplashScreen from '../screens/auth/SplashScreen';
import Authentication from '../screens/auth/Authentication';

const Stack = createStackNavigator();

function AuthenticationStack() {
  return (
    <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Register" component={Register} options={{headerShown: true}}/>
    </Stack.Navigator>
  );
}

function AuthNavigator() {
  return (
    <Stack.Navigator initialRouteName="SplashScreen" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="Authentication" component={Authentication} />
      <Stack.Screen name="Home" component={BottomTabNavigator} />
      <Stack.Screen name="AuthenticationStack" component={AuthenticationStack} />
    </Stack.Navigator>
  );
}

export default AuthNavigator;
