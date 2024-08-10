import React, { useEffect, useState, useContext } from 'react';
import { StyleSheet, Text, SafeAreaView, TouchableOpacity, ScrollView, Image, View, ActivityIndicator  } from 'react-native';
import { COLORS, ROUTES } from '../../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth, firestore } from '../../../config';
import { ProfileContext } from './ProfileContext';
import Icon from 'react-native-vector-icons/Ionicons';

const Profile = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userUid, setUserUid] = useState('');

  useEffect(() => {
    const fetchUserUid = async () => {
      const storedUserUid = await AsyncStorage.getItem('userUid');
      if (storedUserUid) {
        setUserUid(storedUserUid);
      }
      setLoading(false);
    };

    fetchUserUid();
  }, []);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        if (userUid) {
          const userDoc = await firestore.collection('users').doc(userUid).get();
          if (userDoc.exists) {
            setUserData(userDoc.data());
          } else {
            console.log('No such document!');
          }
        } else {
          console.log('No UID provided');
        }
      } catch (err) {
        console.error('Error fetching user data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [userUid]);
  
  const handleLogout = async () => {
    try {
      await auth.signOut();
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('userUid');
      navigation.replace('AuthenticationStack');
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
      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      ) : (
        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.scrollViewContent} 
          showsVerticalScrollIndicator={false}
        >
          {userData ? (
            <View style={styles.profileContainer}>
              <Image 
                style={styles.profileImage} 
                source={profileImage} 
              />
              <Text style={styles.nameText}>{userData.name}</Text>
              <View style={styles.infoContainer}>
                <Text style={styles.label}>Email</Text>
                <Text style={styles.data}>{userData.email}</Text>
              </View>
              <View style={styles.infoContainer}>
                <Text style={styles.label}>UID</Text>
                <Text style={styles.data}>{userData.uid}</Text>
              </View>
            </View>
          ) : (
            <Text style={styles.noDataText}>No user data found.</Text>
          )}
        </ScrollView>
      )}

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
    padding: 10,
    backgroundColor: COLORS.primary,
    shadowColor: '#000', // Warna bayangan
    shadowOffset: { width: 0, height: 4 }, // Jarak bayangan
    shadowOpacity: 0.3, // Opacity bayangan
    shadowRadius: 8, // Radius bayangan
    elevation: 8, // Elevation untuk Android
  },
  backButton: {
    marginRight: 15,
  }, 
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    flex: 1,
    textAlign: 'flex-start',
    marginHorizontal: 5,
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  scrollViewContent: {
    flexGrow: 1,
  },
  profileContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    height: 150,
    width: 150,
    borderRadius: 75,
    marginBottom: 5,
  },
  nameText: {
    fontSize: 24,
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
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 5,
  },
  data: {
    fontSize: 16,
    color: '#333',
  },
  infoContainer: {
    width: '100%',
    paddingHorizontal: 20,
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 5,
    fontSize: 18,
    width: '80%',
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  logoutButton: {
    marginBottom: 230,
    backgroundColor: '#FF3B30',
  },
});

