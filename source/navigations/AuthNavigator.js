import React from "react";
import { createStackNavigator } from "react-navigation-stack";
import {LoginScreen, RegisterScreen} from '../Screen';
import {ROUTES} from '../../source/config/routes';


const Stack = createStackNavigator();
// Navigator, Screen, Group

function AuthNavigator(){
    console.log(Stack);
    return(
        <Stack.Navigator>
            <Stack.Screen name="ROUTES.Login" component={Login}/>
        </Stack.Navigator>
    );
}

export default AuthNavigator;