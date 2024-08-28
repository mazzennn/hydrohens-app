import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../../../api';
import SplashScreen from './SplashScreen';

const Authentication = ({ navigation }) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await AsyncStorage.getItem('access_token');
        if (token) {
          // Optionally validate the token here if required
          // For example, make a request to an endpoint to verify token validity
          const response = await fetch(`${API_URL}/validate`, {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${token}`,
            },
          });

          if (response.ok) {
            // If valid, refresh the token
            const refreshResponse = await fetch(`${API_URL}/refresh-token`, {
              method: 'GET',
              headers: {
                'Authorization': `Bearer ${token}`,
              },
            });

            if (refreshResponse.ok) {
              const data = await refreshResponse.json();
              // Store the new token if provided
              if (data.new_token) {
                await AsyncStorage.setItem('access_token', data.new_token);
              }
              navigation.replace('Home'); // Token valid and refreshed, navigate to Home
            } else {
              Alert.alert("Session Expired", "Your session has expired. Please log in again.");
              navigation.replace('AuthenticationStack'); // Error refreshing token, navigate to login
            }
          } else {
            Alert.alert("Session Expired", "Your session has expired. Please log in again.");
            navigation.replace('AuthenticationStack'); // Token not valid, navigate to login
          }
        } else {
          navigation.replace('AuthenticationStack'); // No token, navigate to login
        }
      } catch (error) {
        console.error('Error checking token:', error);
        navigation.replace('AuthenticationStack'); // Error occurred, navigate to login
      } finally {
        setLoading(false); // Always set loading to false after checking
      }
    };

    checkAuth();
  }, [navigation]);

  if (loading) {
    return <SplashScreen/>; // Display splash screen while loading
  }

  // Return null or some fallback UI if needed
  return null;
};


export default Authentication;
