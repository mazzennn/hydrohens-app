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
        const unsubscribe = auth.onAuthStateChanged(currentUser => {
          if (currentUser) {
            AsyncStorage.setItem('user', JSON.stringify(currentUser));
            AsyncStorage.setItem('userUid', currentUser.uid); // Menyimpan UID pengguna yang terautentikasi
            navigation.replace(ROUTES.HOME);
          } else {
            navigation.replace('AuthenticationStack');
          }
        });

        return () => unsubscribe(); // Membersihkan listener saat komponen di-unmount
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