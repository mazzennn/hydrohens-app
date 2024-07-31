import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ROUTES } from '../../constants';
import { auth } from '../../../config';

const Authentication = ({ navigation }) => {
  useEffect(() => {
    const checkAuthStatus = async () => {
      const user = await AsyncStorage.getItem('user');
      if (user) {
        navigation.replace(ROUTES.HOME);
      } else {
        auth.onAuthStateChanged(currentUser => {
          if (currentUser) {
            AsyncStorage.setItem('user', JSON.stringify(currentUser));
            navigation.replace(ROUTES.HOME);
          } else {
            navigation.replace('AuthenticationStack');
          }
        });
      }
    };

    checkAuthStatus();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text>Authenticating...</Text>
      <ActivityIndicator size="large" color="#0000ff" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Authentication;