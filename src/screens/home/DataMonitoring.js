import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, ActivityIndicator } from 'react-native';
import { db } from '../../../config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { onValue, ref, set } from "firebase/database";

const DataMonitoring = () => {
  const [latestData, setLatestData] = useState(null);
  const [isEnabled, setIsEnabled] = useState(false);
  const [userUid, setUserUid] = useState('');
  const [loading, setLoading] = useState(true);

  const toggleSwitch = () => {
    const newStatus = !isEnabled;
    setIsEnabled(newStatus);
    updateDatabase(newStatus);
  };

  useEffect(() => {
    const fetchUserUid = async () => {
      const storedUserUid = await AsyncStorage.getItem('userUid');
      console.log('UID loaded:', storedUserUid); // Log UID
      if (storedUserUid) {
        setUserUid(storedUserUid);
      }
      setLoading(false);
    };

    fetchUserUid();
  }, []);

  useEffect(() => {
    if (!userUid) return;

    const startCountRef = ref(db, 'UsersData/' + userUid + '/readings/');
    const unsubscribe = onValue(startCountRef, (snapshot) => { 
      const data = snapshot.val();
      if (data) {
        const keys = Object.keys(data);
        const latestKey = keys[keys.length - 1]; // Kunci terbaru
        const latestPost = { id: latestKey, ...data[latestKey] };
        console.log(latestPost);
        setLatestData(latestPost);
      } else {
        setLatestData(null);
      }
    });

    return () => unsubscribe(); // Cleanup listener saat komponen unmount
  }, [userUid]);

  const updateDatabase = (status) => {
    if (!userUid) return;

    set(ref(db, `/users/${userUid}/deviceStatus`), {
      status: status ? "ON" : "OFF"
    }).then(() => {
      console.log("Status updated successfully.");
    }).catch((error) => {
      console.error("Error updating status: ", error);
    });
  };

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>User UID: {userUid}</Text>
      {latestData ? (
        <View>
          <Text style={styles.text}>pH: {latestData.ph}</Text>
          <Text style={styles.text}>TDS: {latestData.tds}</Text>
        </View>
      ) : (
        <Text style={styles.text}>Tidak ada data</Text>
      )}

      <Text>{isEnabled ? "Device is ON" : "Device is OFF"}</Text>
      <Switch
        trackColor={{ false: "#767577", true: "#81b0ff" }}
        thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
        ios_backgroundColor="#3e3e3e"
        onValueChange={toggleSwitch}
        value={isEnabled}
      />
    </View>
  );
}

export default DataMonitoring;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  text: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 20,
  },
});
