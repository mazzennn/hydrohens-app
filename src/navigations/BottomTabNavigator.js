import React from 'react';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import {StyleSheet, Platform, TouchableOpacity, View, Image} from 'react-native';
import {COLORS, ROUTES} from '../constants';
import { Home, Kontrol, History, Profile } from '../screens';
import Icon from 'react-native-vector-icons/Ionicons';
import ProfileNavigator from './ProfileNavigator';

import {useNavigation} from '@react-navigation/native';

const Tab = createMaterialBottomTabNavigator();

function BottomTabNavigator() {
  const navigation = useNavigation();

  return (
    <Tab.Navigator
      inactiveColor='#BFCDDB'
      activeColor='#151515'
      barStyle={{
        backgroundColor: 'white',
        height: 60,
        position: 'absolute',
        bottom: 16,
        right: 16,
        left: 16,
      }}
    >
      <Tab.Screen
        name={ROUTES.HOME_TAB}
        component={Home}
        options={{
          tabBarLabel: 'Monitoring',
          title: 'Monitoring',
          tabBarIcon: ({ color, focused }) => (
            <Image source={require('../assets/icons/homeicon.jpg')} style={{ height: 27, width: 27 }} />
          ),
        }}
      />
      <Tab.Screen
        name={ROUTES.CONTROL}
        component={Kontrol}
        options={{
          tabBarLabel: 'Kontrol',
          title: 'Kontrol',
          tabBarIcon: ({ color }) => (
            <Image source={require('../assets/icons/navigationicon.jpg')} style={{ height: 27, width: 27 }} />
          ),
        }}
      />
      <Tab.Screen
        name={ROUTES.HISTORY}
        component={History}
        options={{
          tabBarLabel: 'Riwayat',
          title: 'Riwayat',
          tabBarIcon: ({ color }) => (
            <Image source={require('../assets/icons/jam-icon.png')} style={{ height: 27, width: 27 }} />
          ),
        }}
      />
      <Tab.Screen
        name={ROUTES.PROFILE_SETTINGS}
        component={ProfileNavigator}
        options={{
          tabBarLabel: 'Profil',
          title: 'Profil',
          headerShown: true,
          tabBarIcon: ({ color }) => (
            <Image source={require('../assets/icons/user.png')} style={{ height: 27, width: 27 }} />
          ),
          headerRight: () => {
            return (
              <TouchableOpacity onPress={() => navigation.openDrawer()}>
                <Icon
                  name={Platform.OS === 'ios' ? 'ios-menu' : 'md-menu'}
                  size={30}
                  color={COLORS.dark}
                  style={{ marginRight: 10 }}
                />
              </TouchableOpacity>
            );
          },
        }}
      />
    </Tab.Navigator>
  );
}

export default BottomTabNavigator;
