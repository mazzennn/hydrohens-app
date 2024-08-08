import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ROUTES } from '../../constants';
import { auth } from '../../../config';

const Authentication = ({ navigation }) => {
  useEffect(() => {
    const checkAuthStatus = async () => {
      // Cek apakah UID pengguna disimpan di AsyncStorage
      const storedUserUid = await AsyncStorage.getItem('userUid');
      if (storedUserUid) {
        navigation.replace(ROUTES.HOME);
      } else {
        // Jika tidak ada UID di AsyncStorage, periksa status autentikasi Firebase
        const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
          if (currentUser) {
            await AsyncStorage.setItem('userUid', currentUser.uid);
            navigation.replace(ROUTES.HOME);
          } else {
            navigation.replace('AuthenticationStack');
          }
        });

        // Membersihkan listener saat komponen di-unmount
        return () => unsubscribe();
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
