import {View, Text} from 'react-native'
import React from 'react'
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import TopHistory from '../Screen/top/TopHistory';
import TopInfo from '../Screen/top/TopInfo';
import { COLORS } from '../../src/constants';

const Tab = createMaterialTopTabNavigator();

const TopTab = () => {
    return(
        <View style={{flex: 1}}>
            <View style={{backgroundColor: COLORS.bgColor}}>
                <View>
                    <Text>Halo</Text> 
                </View>
            </View> 
            <Tab.Navigator>
                <Tab.Screen name='History' component={TopHistory} />
                <Tab.Screen name='Info' component={TopInfo} />
            </Tab.Navigator>
        </View>
    )
}

export default TopTab;