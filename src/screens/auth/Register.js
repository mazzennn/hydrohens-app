import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, ROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { register } from '../../../api';

const Register = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const navigation = useNavigation();

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Password Tidak Sesuai');
      setError('Passwords do not match');
      return;
    }

    try {
      await register(name, email, password);
      Alert.alert('Success', 'Pendaftaran Akun Berhasil. Silakan login.');
      navigation.navigate(ROUTES.LOGIN);
    } catch (e) {
      if (e.response && e.response.data && e.response.data.detail === 'Email already registered') {
        Alert.alert('Error', 'Email sudah digunakan');
      } else {
        Alert.alert('Error', 'Pendaftaran Akun Gagal');
      }
      setError('Registration failed');
    }
  };

  return (
    <SafeAreaView style={styles.main}>
      <View style={styles.card}>
        <Text style={styles.title}>Buat Akun</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Nama Lengkap"
            value={name}
            onChangeText={text => setName(text)}
          />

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

          <TextInput
            style={styles.input}
            placeholder="Konfirmasi Password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={text => setConfirmPassword(text)}
          />
            <Text style={styles.infoText}>
              *Password minimal <Text style={styles.boldText}>8 Karakter</Text>, mengandung <Text style={styles.boldText}>huruf kapital</Text>, dan <Text style={styles.boldText}>angka</Text>.
            </Text>
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.buttonWrapper}>
          <LinearGradient
            colors={[COLORS.gradientForm, COLORS.primary]}
            style={styles.linearGradient}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 1.0, x: 0.0 }}
          >
            <TouchableOpacity onPress={handleRegister} style={styles.button}>
              <Text style={styles.buttonText}>Daftar</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        <View style={styles.footer}>
            <Text style={styles.footerText}>Sudah punya akun?</Text>
            <TouchableOpacity onPress={() => navigation.navigate(ROUTES.LOGIN)}>
              <Text style={styles.backToLoginText}>Masuk</Text>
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
    backgroundColor: COLORS.background,
  },
  card: {
    backgroundColor: COLORS.white,
    width: '90%',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: COLORS.primary,
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.grayLight,
    padding: 15,
    marginVertical: 10,
    borderRadius: 10,
    backgroundColor: COLORS.white,
    height: 50,
    fontSize: 16,
  },
  buttonWrapper: {
    height: 55,
    marginTop: 12,
  },
  linearGradient: {
    borderRadius: 50,
    height: '100%',
  },
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '500',
  },
  backToLoginText: {
    color: COLORS.primary,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: "bold",
    marginStart: 3,
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 10,
  },
  footer: {
    flexDirection: 'row',
    marginTop: 20,
  },
  footerText: {
    color: COLORS.gray,
    fontWeight: 'bold',
  },
  infoText: {
    fontSize: 14,
    color: '#555',
  },
  boldText: {
    fontWeight: 'bold',
    color: '#555',
  },
});

export default Register;
