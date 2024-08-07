import React from 'react';
import { useContext } from 'react';
import { StyleSheet, Text, SafeAreaView, TouchableOpacity, ScrollView, Image } from 'react-native';
import { COLORS, ROUTES } from '../../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '../../../config'
import { ProfileContext } from './ProfileContext';


const Profile = ({ navigation }) => {
  const handleLogout = async () => {
    try {
      await auth.signOut();
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('userUid');
      // navigation.replace('AuthenticationStack');
    } catch (error) {
      console.error("Error logging out: ", error);
    }
  };
  const { profileImage } = useContext(ProfileContext); 

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
      <ScrollView 
        style={{ flex: 1, backgroundColor: '#fff', padding: 20 }} 
        contentContainerStyle={{ justifyContent: 'center', alignItems: 'center' }} 
        showsVerticalScrollIndicator={false}>
        <Image 
          style={{ height: 150, width: 150, borderRadius: 75 }} source={profileImage} />

          {/* <Text>{routes.params ? routes.params.userId : user.uid}</Text> */}
          <Text style={{fontSize: 18, fontWeight: 'bold', color: 'black', marginTop: 10, marginBottom: 10}}>Budiono Siregar</Text>
          <Text style={{fontSize:12, fontWeight: '600', color: '#666', textAlign: 'center', marginBottom: 10}}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque gravida dolor lectus, in gravida quam feugiat et. Interdum et malesuada fames ac ante ipsum primis in faucibus. Suspendisse tristique porta risus eu faucibus.</Text>

          
      </ScrollView>
      <TouchableOpacity 
        onPress={() => {
          navigation.navigate('EditProfile');
        }}
        style={{
          backgroundColor: COLORS.primary,
          padding: 17,
          margin: 30,
          borderRadius: 5,
          fontSize: 18,
          width: 300,
        }}>
        <Text style={{color: '#fff', fontWeight: 'bold', textAlign: 'center'}}>Edit Profile</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={handleLogout}
        style={{
          backgroundColor: COLORS.primary,
          padding: 17,
          marginBottom: 230,
          borderRadius: 5,
          fontSize: 18,
          width: 300,}}
        activeOpacity={0.8}>
        <Text style={{color: '#fff', fontWeight: 'bold', textAlign: 'center',}}>Log out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Profile;

