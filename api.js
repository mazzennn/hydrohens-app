import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import qs from 'qs'; // Tambahkan ini

const API_URL = 'http://192.168.18.27:8000';
const WS_BASE_URL = 'ws://192.168.18.27:8000';

export { API_URL, WS_BASE_URL };

export const login = async (email, password) => {
  try {
    const response = await axios.post(`${API_URL}/user/login`, 
      qs.stringify({ username: email, password }), // Gunakan qs.stringify
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded', // Set header
        },
      }
    );
    await AsyncStorage.setItem('access_token', response.data.access_token);
    return response.data;
  } catch (error) {
    console.error('Login failed', error);
    throw error;
  }
};

export const fetchProtectedData = async () => {
  const token = await AsyncStorage.getItem('access_token');
  console.log('Token Header:', `Bearer ${token}`);
  try {
    const response = await axios.get(`${API_URL}/protected-endpoint`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    console.error('Failed to fetch protected data', error);
    throw error;
  }
};

export const register = async (name, email, password, defaultProfileImage) => {
  try {
    const response = await axios.post(`${API_URL}/user/register`, { name, email, password, defaultProfileImage });
    return response.data;
  } catch (error) {
    console.error('Registration failed', error);
    throw error;
  }
};

export const testConnection = async () => {
  try {
    const response = await axios.get(`${API_URL}/test`);
    console.log('Backend response:', response.data);
  } catch (error) {
    console.error('Error connecting to backend:', error);
  }
};

export const fetchSwitchStatus = async (uid) => {
  try {
    const response = await fetch(`${API_URL}/switch-status/${uid}`);
    if (!response.ok) throw new Error('Failed to fetch switch status');
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Failed to fetch switch status:', error);
    throw error; // Re-throw error to handle it in the calling component
  }
};

export const fetchSensorData = async (uid, setData) => {
  try {
      const response = await axios.get(`${API_URL}/sensor-data?uid=${uid}&days=7`);
      setData(response.data.data);
  } catch (error) {
      console.error('Error fetching sensor data:', error);
  }
};

export const changePassword = async (currentPassword, newPassword) => {
  const token = await AsyncStorage.getItem('access_token');
  try {
    const response = await axios.post(`${API_URL}/change-password`, {
      current_password: currentPassword,
      new_password: newPassword,
    },
    {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    throw error.response ? error.response.data : new Error('Network Error'); // Menangani kesalahan
  }
};