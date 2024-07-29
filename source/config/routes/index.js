import React, { Component } from 'react'
import { Text, View, Image } from 'react-native'

import { NavigationContainer } from '@react-navigation/native'
import { createMaterialBottomTabNavigator} from '@react-navigation/material-bottom-tabs'
import { createStackNavigator } from 'react-navigation-stack'
import Home from '../../page/Home'
import Activity from '../../page/Activity'
import Notification from '../../page/Notification'
import Account from '../../page/Account'

// const Stack = createStackNavigator();
const MaterialBottom = createMaterialBottomTabNavigator();

export default class Routes extends Component {
  render() {
    return (
      <NavigationContainer>
      {/* <Stack.Navigator initialRouteName="LoginScreen">
      <Stack.Screen 
        name="Login"
        component={LoginScreen}/>

      <Stack.Screen 
        name="Monitoring"
        component={Routes}/>
      </Stack.Navigator> */}

        <MaterialBottom.Navigator
        inactiveColor='#BFCDDB'
        activeColor='#151515'
        barStyle={{backgroundColor:'white',
          height:60,
          position: 'absolute',
          bottom:16,
          right:16,
          left:16,
        }}
        >
            <MaterialBottom.Screen name="Home" component={Home}
                options={{
                  tabBarLabel: 'Monitoring',
                  tabBarIcon: ({ color, focused }) => (
                    <View>
                      <Image source={require('../../assets/icon/homeicon.jpg')} style={{height:27,width:27}}/>
                    </View>
                  )
                }}
                />
            <MaterialBottom.Screen name="Aktifitas" component={Activity}
                options={{
                  tabBarLabel: 'Aktifitas',
                  tabBarIcon: ({ color }) => (
                    <View>
                      <Image source={require('../../assets/icon/navigationicon.jpg')} style={{height:27,width:27}}/>
                    </View>
                  )
                }}
            />
            <MaterialBottom.Screen name="Notifikasi" component={Notification}
                options={{
                  tabBarLabel: 'Notifikasi',
                  tabBarIcon: ({ color }) => (
                    <View>
                      <Image source={require('../../assets/icon/bell.png')} style={{height:27,width:27}}/>
                    </View>
                  )
                }}
            />
            <MaterialBottom.Screen name="Akun" component={Account}
                options={{
                  tabBarLabel: 'Akun',
                  tabBarIcon: ({ color }) => (
                    <View>
                      <Image source={require('../../assets/icon/user.png')} style={{height:27,width:27}}/>
                    </View>
                  )
                }}
            />
        </MaterialBottom.Navigator>
      </NavigationContainer>
    )
  }
}

