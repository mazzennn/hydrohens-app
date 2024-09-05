import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Image, StyleSheet, Alert, TouchableOpacity, Dimensions } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import { ProfileContext } from './ProfileContext'; // Pastikan path ini benar
import Icon from 'react-native-vector-icons/Ionicons'; // Import Icon
import { changePassword } from '../../../api';

const { width } = Dimensions.get('window');

const EditProfile = ({ navigation }) => {
  const { profileImage, updateProfileImage } = useContext(ProfileContext);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const selectProfileImage = () => {
    const options = {
      mediaType: 'photo',
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) {
        console.log('User cancelled image picker');
      } else if (response.errorMessage) {
        console.log('ImagePicker Error: ', response.errorMessage);
      } else {
        const source = response.assets[0].uri;
        updateProfileImage(source); // Update using context function
        Alert.alert('Yeay', 'Foto profilmu berhasil diubah');
      }
    });
  };

  const handleChangePassword = async () => {
    try {
      const data = await changePassword(currentPassword, newPassword);
      if (data.message === 'Password updated successfully'){
        Alert.alert('Success', 'Password has been updated successfully');
        navigation.navigate('Profile'); // Navigasi ke layar lain setelah sukses
      }
    } catch (error) {
      Alert.alert('Error', error.detail || 'Something went wrong'); // Menampilkan pesan kesalahan
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profil</Text>
      </View>
      <View style={styles.editProfileContainer}>
      <View style={styles.profileImageContainer}>
          <TouchableOpacity onPress={selectProfileImage} style={styles.profileImageWrapper}>
            <Image source={profileImage} style={styles.profileImage} />
            <View style={styles.iconOverlay}>
              <Icon name="camera" size={24} color="white" />
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.changePasswordContainer}>
          <TextInput
            placeholder="Current Password"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            secureTextEntry
            style={styles.input}
          />
          <TextInput
            placeholder="New Password"
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry
            style={styles.input}
          />
          <TouchableOpacity style={styles.button} onPress={handleChangePassword}>
            <Text style={styles.buttonText}>Ubah Password</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default EditProfile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white', 
    width: '100%', 
    padding: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  profileImageContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  profileImageWrapper: {
    position: 'relative',
  },
  iconOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 5,
    borderRadius: 15,
  },
  editProfileContainer: {
    marginTop: 10,
    backgroundColor: 'white',
    width: 0.93 * width,
    borderRadius: 5,
    padding: 20,
    elevation: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  changePasswordContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    width: '100%',
  },
  button: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
