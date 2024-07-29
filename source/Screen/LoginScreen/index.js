import React, {Component, useState, createRef} from 'react';
import { View, Text, ScrollView, StyleSheet, KeyboardAvoidingView, TextInput, TouchableOpacity, Alert} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = ({navigation}) => {
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const handleprocess = () => {

    if (!userEmail) {
      alert('Tolong isi Email atau Password dulu yaaa syg :)');
      return;
    }
    if (!userPassword) {
      alert('Password kamu belum diisi nih :(');
      return;
    }
    // CALL API LOGIN
    
    // if true login 
    AsyncStorage.setItem('username', userEmail);
    AsyncStorage.setItem('password', userPassword);
    navigation.replace('index');
    // end if true login

    // END CALL API LOGIN
    // var date ={
    //   cred: {
    //     username : userEmail,
    //     password : userPassword
    //   },
    // }
  }

  return (
    <View style={styles.mainbody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center'}}>

          <KeyboardAvoidingView enabled>
          <View>
            <View style={{alignItems:'center'}}>
              <Text style={{fontSize: 20, fontWeight:'bold'}}>Silakan Login</Text>
            </View>

            <View style={styles.insection}>
              <TextInput 
                style={styles.inputlog}
                onChangeText= {(userEmail)=> setUserEmail(userEmail)}
                selectionColor='blue'
                placeholder='Masukkan Username Kamu'
                placeholderTextColor="#8b9cb5"
                autoCapitalize='none'
                keyboardType='email-address'
                returnKeyType='next'
                underlineColorAndroid="#f000"
                blurOnSubmit={false}/>
            </View>

          </View>
          <View style={styles.insection}>
              <TextInput 
                style={styles.inputlog}
                onChangeText= {(userPassword)=> setUserPassword(userPassword)}
                selectionColor='blue'
                placeholder='Masukkan Password Kamu'
                placeholderTextColor="#808e9b"
                keyboardType='default'
                blurOnSubmit={false}
                secureTextEntry={true}
                underlineColorAndroid="f000"
                returnKeyType='next'/>
            </View>
            <TouchableOpacity 
              style={styles.buttonlogin}
              activeOpacity={0.5}
              onPress={handleprocess}>
              <Text style={styles.buttonTextlogin}>LOGIN</Text>
            </TouchableOpacity>
          </KeyboardAvoidingView>
      </ScrollView>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  mainbody:{
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#90E0EF',
    alignContent: 'center',
  },
  insection:{
    flexDirection:'row',
    height: 40,
    marginTop: 20,
    marginLeft: 35,
    marginRight:35,
  },
  inputlog:{
    backgroundColor: "#fff",
    color: "#1e272e",
    paddingLeft: 15,
    paddingRight: 15,
    borderWidth: 1,
    borderRadius: 10,
    borderColor: '#dadae8'
  },
  buttonTextlogin:{
    color: '#fff',
    paddingVertical: 10,
    fontSize: 15,
    fontWeight: 'bold'
  },
  buttonlogin:{
    backgroundColor: '#03045E',
    borderColor: '#7DE24E',
    borderRadius: 5,
    borderWidth: 0,
    height: 40,
    alignItems: 'center',
    marginLeft: 35,
    marginRight: 35,
    marginTop: 20,
    marginBottom: 25,
  },
})