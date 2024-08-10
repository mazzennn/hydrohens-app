import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, ROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { auth } from '../../../config';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    auth.signInWithEmailAndPassword(email, password)
      .then(async (userCredential) => {
        const user = userCredential.user;

        if (user.emailVerified) {
          // Simpan UID pengguna ke AsyncStorage
          await AsyncStorage.setItem('userUid', user.uid);
          console.log('UID saved:', user.uid);

          // Arahkan pengguna ke halaman utama
          Alert.alert('Login berhasil!', 'Kamu berhasil masuk.', [
            { text: 'OK', onPress: () => navigation.replace(ROUTES.HOME) },
          ]);
        } else {
          // Tampilkan pesan jika email belum diverifikasi
          Alert.alert(
            'Email Belum Terverifikasi',
            'Kamu perlu memverifikasi email terlebih dahulu. Silakan cek email kamu untuk link verifikasi.',
            [
              {
                text: 'Kirim Ulang Email Verifikasi',
                onPress: async () => {
                  await user.sendEmailVerification();
                  Alert.alert('Email Verifikasi Terkirim', 'Silakan cek email kamu untuk link verifikasi.');
                },
              },
              {
                text: 'OK',
                onPress: () => auth.signOut(), // Logout jika tidak terverifikasi
              },
            ]
          );
        }
      })
      .catch(error => {
        handleFirebaseError(error);
      });
  };

  const handleFirebaseError = (error) => {
    if (error.code === 'auth/too-many-requests') {
      Alert.alert('Terlalu Banyak Permintaan', 'Kami telah memblokir permintaan dari perangkat ini karena aktivitas yang tidak biasa. Coba lagi nanti.');
    } else {
      Alert.alert('Login Gagal', error.message, [{ text: 'OK' }]);
    }
  };

  const handleRegister = () => {
    navigation.navigate(ROUTES.REGISTER);
  };

  return (
    <SafeAreaView style={styles.main}>
      <View style={styles.container}>
        <View style={styles.wFull}>
          <View style={styles.row}>
            <Text style={styles.brandName}>hydrohens</Text>
          </View>

          <Text style={styles.loginContinueTxt}>Silakan Login untuk Masuk</Text>
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={text => setEmail(text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={text => setPassword(text)}
          />

          <View style={styles.loginBtnWrapper}>
            <LinearGradient
              colors={[COLORS.gradientForm, COLORS.primary]}
              style={styles.linearGradient}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 1.0, x: 0.0 }}
            >
              <TouchableOpacity
                onPress={handleLogin}
                activeOpacity={0.7}
                style={styles.loginBtn}
              >
                <Text style={styles.loginText}>Masuk</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
          {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}> Belum punya akun? </Text>
          <TouchableOpacity onPress={handleRegister}>
            <Text style={styles.signupBtn}>Daftar Disini</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  container: {
    padding: 15,
    width: '100%',
    position: 'relative',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontSize: 42,
    textAlign: 'center',
    fontWeight: 'bold',
    color: COLORS.primary,
    opacity: 0.9,
  },
  loginContinueTxt: {
    fontSize: 21,
    textAlign: 'center',
    color: COLORS.gray,
    marginBottom: 16,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.grayLight,
    padding: 15,
    marginVertical: 10,
    borderRadius: 5,
    height: 55,
    width: '100%',
    paddingVertical: 0,
  },
  loginBtnWrapper: {
    height: 55,
    marginTop: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 5,
  },
  linearGradient: {
    width: '100%',
    borderRadius: 50,
  },
  loginBtn: {
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: 55,
  },
  loginText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '400',
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    textAlign: 'center',
    flexDirection: 'row',
  },
  footerText: {
    color: COLORS.gray,
    fontWeight: 'bold',
  },
  signupBtn: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  wFull: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  error: {
    color: 'red',
    marginTop: 10,
    textAlign: 'center',
  },
});

export default Login;
