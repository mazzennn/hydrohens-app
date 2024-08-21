import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import History from '../screens/home/History';
import DetailPage from '../screens/home/DetailPage'; 

const Tab = createStackNavigator();

function HistoryNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="History" component={History} />
      <Tab.Screen name="DetailPage" component={DetailPage} />
    </Tab.Navigator>
  );
};

export default HistoryNavigator;