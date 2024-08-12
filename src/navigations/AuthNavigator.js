import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { Login, Register } from '../screens';
import { ROUTES } from '../constants';
import BottomTabNavigator from './BottomTabNavigator';
import Authentication from '../screens/auth/Authentication';


const Stack = createStackNavigator();

function AuthenticationStack() {
  return (
    <Stack.Navigator initialRouteName={ROUTES.LOGIN} screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ROUTES.LOGIN} component={Login} />
      <Stack.Screen name={ROUTES.REGISTER} component={Register} options={{headerShown: true}}/>

    </Stack.Navigator>
  );
}

function AuthNavigator() {
  return (
    <Stack.Navigator initialRouteName="Authentication" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Authentication" component={Authentication} />
      <Stack.Screen name={ROUTES.HOME} component={BottomTabNavigator} />
      <Stack.Screen name="AuthenticationStack" component={AuthenticationStack} />
    </Stack.Navigator>
  );
}

export default AuthNavigator;
