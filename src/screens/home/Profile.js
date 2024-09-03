import React, { useEffect, useState, useContext } from 'react';
import { StyleSheet, Text, SafeAreaView, TouchableOpacity, ScrollView, Image, View, ActivityIndicator, ToastAndroid, Alert } from 'react-native';
import { COLORS, ROUTES } from '../../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ProfileContext } from './ProfileContext';
import { fetchProtectedData } from '../../../api';
import LinearGradient from 'react-native-linear-gradient'; 
import Icon from 'react-native-vector-icons/Ionicons';
import Clipboard from '@react-native-clipboard/clipboard';

const Profile = ({ navigation }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [userUid, setUserUid] = useState('');

  const copyToClipboard = (text) => {
    Clipboard.setString(text);
    ToastAndroid.show("UID telah disalin ke clipboard.", ToastAndroid.SHORT);
  };

  useEffect(() => {
    const getData = async () => {
      try {
        const result = await fetchProtectedData();
        console.log('User data:', result);
        setUserData(result);
        setLoading(false);
      } catch (e) {
        console.error('Failed to fetch data:', e);
        setLoading(false);
      }
    };

    getData();
  }, []);

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('access_token');
      navigation.replace('AuthenticationStack');
      console.log('Logged out');
    } catch (error) {
      console.error('Logout failed', error);
    }
  };

  const confirmLogout = () => {
    Alert.alert(
      "Konfirmasi Keluar Aplikasi",
      "Apakah kamu yakin ingin keluar aplikasi?",
      [
        {
          text: "Batal",
          style: "cancel",
        },
        {
          text: "Iya",
          onPress: handleLogout,
        },
      ],
      { cancelable: true }
    );
  };

  const { profileImage } = useContext(ProfileContext);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#0072FF', '#00C6FF']} 
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <Icon name="key-outline" size={30} color="#FFFFFF" style={styles.headerIcon} />
          <Text style={styles.headerText}>Profil</Text>
        </View>
      </LinearGradient>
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
                <View style={styles.uidContainer}>
                  <Text style={styles.data}>{userData.id}</Text>
                  <TouchableOpacity 
                    onPress={() => copyToClipboard(userData.id)} 
                    style={styles.copyButton}
                  >
                    <Icon name="copy-outline" size={20} color="#0072FF" />
                    <Text style={styles.copyButtonText}>Salin</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ) : (
            <Text style={styles.noDataText}>Tidak ada data pengguna yang terdeteksi.</Text>
          )}
        </ScrollView>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          onPress={() => navigation.navigate('EditProfile')}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Ubah Profil</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={confirmLogout}
          style={[styles.button, styles.logoutButton]}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Keluar</Text>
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
  headerGradient: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    elevation: 5,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headerIcon: {
    marginRight: 10,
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
    marginBottom: 90,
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
    backgroundColor: '#FF3B30',
  },
  uidContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 5,
    backgroundColor: '#E0E0E0',
    borderRadius: 5,
    marginLeft: 10,
  },
  copyButtonText: {
    fontSize: 14,
    color: '#0072FF',
    marginLeft: 5,
  },
});
