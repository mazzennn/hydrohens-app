import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import History from '../screens/home/History';
import DetailPage from '../screens/home/DetailPage'; 

const Stack = createStackNavigator();

const HistoryNavigator = () => (
  <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
        initialRouteName={ROUTES.HISTORY}>
        <Stack.Screen name={ROUTES.HISTORY} component={History} />
        <Stack.Screen name="DetailPage" component={DetailPage} />
      </Stack.Navigator>
);

export default HistoryNavigator;