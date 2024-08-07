import React, { useState } from 'react';
import {SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS, ROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { auth, firestore, serverTimestamp } from '../../../config';

const Register = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigation = useNavigation();

  const handleRegister = async () => {
    setError(''); // Clear previous errors

    try {
      const userCredentialReg = await auth.createUserWithEmailAndPassword(email, password);
      const user = userCredentialReg.user;
      console.log('User created: ', user);

      // Save user data to Firestore
      await firestore.collection('users').doc(user.uid).set({
        uid: user.uid,
        email: user.email,
        name: name,
        photoURL: 'user.jpeg',
        createdAt: serverTimestamp(),
      });
      console.log('User data saved to Firestore');

      navigation.navigate("AuthenticationStack")

      Alert.alert(
        "Registration Successful",
        "You have registered successfully.",
        [
          {
            text: "OK",
            onPress: () => navigation.navigate("AuthenticationStack")
          }
        ]
      );
    } catch (error) {
      // Handle errors here
      if (error.code === 'auth/email-already-in-use') {
        setError('The email address is already in use by another account.');
      } else {
        setError(error.message);
      }
      console.error('Error creating user: ', error);
    }
  };

  return (
    <SafeAreaView style={styles.main}>
      <View style={styles.container}>
        <View style={styles.wFull}>
          <TextInput
            style={styles.input}
            placeholder="Full Name"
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
        </View>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.loginBtnWrapper}>
          <LinearGradient
            colors={[COLORS.gradientForm, COLORS.primary]}
            style={styles.linearGradient}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 1.0, x: 0.0 }}>
            <TouchableOpacity
              onPress={handleRegister}
              activeOpacity={0.7}
              style={styles.loginBtn}>
              <Text style={styles.loginText}>Register</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Register;

const styles = StyleSheet.create({
  wFull: {
    width: '100%',
  },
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
  input: {
    borderWidth: 1,
    borderColor: COLORS.grayLight,
    padding: 15,
    marginVertical: 10,
    borderRadius: 5,
    height: 55,
    paddingVertical: 0,
  },
  loginBtnWrapper: {
    width: '100%',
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
  error: {
    color: 'red',
    marginTop: 10,
    textAlign: 'center',
  },
});
