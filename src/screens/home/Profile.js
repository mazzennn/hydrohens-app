import React from 'react';
import {StyleSheet, Text, SafeAreaView, TouchableOpacity} from 'react-native';
import {COLORS, ROUTES} from '../../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '../../../config'

const Profile = ({navigation}) => {
  const handleLogout = async () => {
    try {
      await auth.signOut();
      await AsyncStorage.removeItem('user'); 
      navigation.replace('AuthenticationStack'); 
    } catch (error) {
      console.error("Error logging out: ", error);
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.bgColor,
      }}>
      <Text>Profile</Text>

      <TouchableOpacity
        onPress={handleLogout}
        style={styles.button}
        activeOpacity={0.8}>
        <Text style={styles.buttonText}>Log out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    padding: 17,
    margin: 10,
    borderRadius: 5,
    fontSize: 18,
    width: 180,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
