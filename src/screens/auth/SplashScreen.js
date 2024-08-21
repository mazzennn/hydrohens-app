import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const SplashScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
   
    const timeout = setTimeout(() => {
      navigation.replace('Login');  
    }, 4000); 

    return () => clearTimeout(timeout); 
  }, [navigation]);

  return (
    <LinearGradient
      colors={['#f5f5f5', '#a151b8']}  
      style={styles.container}
    >
      <View style={styles.logoContainer}>
        <Image 
          source={require('../../assets/image/logo.png')} // Ganti dengan logo aplikasi Anda
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.appName}>Selamat Datang</Text>
        <ActivityIndicator size="large" color="#fff" style={styles.loader} />
      </View>
    </LinearGradient>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 300,
    height: 300,
  },
  appName: {
    fontSize: 28,
    color: '#fff',  
    fontWeight: 'bold',
    marginTop: 20,
  },
  loader: {
    marginTop: 30,
  },
});
