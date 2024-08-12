import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ROUTES } from '../../constants';
import { auth } from '../../../config';

const Authentication = ({ navigation }) => {
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await AsyncStorage.getItem('access_token');
        if (token) {
          navigation.replace('Home'); // Jika token ditemukan, arahkan ke BottomTabNavigator
        } else {
          navigation.replace('AuthenticationStack'); // Jika token tidak ditemukan, arahkan ke AuthenticationStack
        }
      } catch (error) {
        console.error('Error checking token:', error);
        navigation.replace('AuthenticationStack');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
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
