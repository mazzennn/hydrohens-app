import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import AuthNavigator from './src/navigations/AuthNavigator';
import Home from './src/screens/home/Home';

export default function App() {
  
  return (
    <NavigationContainer>
      <AuthNavigator />
    </NavigationContainer>
  );
}
