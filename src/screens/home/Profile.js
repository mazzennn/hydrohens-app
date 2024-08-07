import React, { useContext } from 'react';
import { StyleSheet, Text, SafeAreaView, TouchableOpacity, ScrollView, Image, View } from 'react-native';
import { COLORS, ROUTES } from '../../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth } from '../../../config';
import { ProfileContext } from './ProfileContext';
import Icon from 'react-native-vector-icons/Ionicons'; // Pastikan untuk menginstal pustaka ini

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
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Profil</Text>
      </View>
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollViewContent} 
        showsVerticalScrollIndicator={false}
      >
        <Image 
          style={styles.profileImage} 
          source={profileImage} 
        />
        <Text style={styles.nameText}>Budiono Siregar</Text>
        <Text style={styles.descriptionText}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque gravida dolor lectus, in gravida quam feugiat et. Interdum et malesuada fames ac ante ipsum primis in faucibus. Suspendisse tristique porta risus eu faucibus.
        </Text>
      </ScrollView>
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          onPress={() => navigation.navigate('EditProfile')}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleLogout}
          style={[styles.button, styles.logoutButton]}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Log out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: COLORS.primary,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grey,
  },
  backButton: {
    marginRight: 15,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    flex: 1,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  scrollViewContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    height: 150,
    width: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  nameText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 17,
    borderRadius: 5,
    fontSize: 18,
    width: 300,
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logoutButton: {
    marginBottom: 230,
  },
});

