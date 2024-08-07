import React, { createContext, useState, useEffect } from 'react';
import { Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const ProfileContext = createContext();

export const ProfileProvider = ({ children }) => {
  const [profileImage, setProfileImage] = useState(require('../../assets/default_profile.png')); // Default image

  useEffect(() => {
    const loadProfileImage = async () => {
      try {
        const imageUri = await AsyncStorage.getItem('profileImage');
        if (imageUri) {
          setProfileImage({ uri: imageUri });
        }
      } catch (error) {
        console.error('Failed to load profile image:', error);
      }
    };

    loadProfileImage();
  }, []);

  const updateProfileImage = async (newImageUri) => {
    try {
      await AsyncStorage.setItem('profileImage', newImageUri);
      setProfileImage({ uri: newImageUri });
    } catch (error) {
      console.error('Failed to update profile image:', error);
    }
  };

  return (
    <ProfileContext.Provider value={{ profileImage, updateProfileImage }}>
      {children}
    </ProfileContext.Provider>
  );
};
