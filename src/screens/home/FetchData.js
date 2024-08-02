import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { db } from '../../../config';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { onValue, ref } from 'firebase/database';
import { COLORS } from '../../constants';

const FetchData = () => {
  const [latestData, setLatestData] = useState(null);
  const [userUid, setUserUid] = useState('');
  const [loading, setLoading] = useState(true);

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

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  return (
    <View style={styles.container}>
      {latestData ? (
        <View style={styles.dataContainer}>
          <View style={styles.row}>
            <View style={styles.circleContainer}>
              <View style={styles.circle}>
                <Text style={styles.circleText}>{latestData.ph}</Text>
              </View>
              <Text style={styles.label}>pH</Text>
            </View>
            <View style={styles.circleContainer}>
              <View style={styles.circle}>
                <Text style={styles.circleText}>{latestData.tds}</Text>
              </View>
              <Text style={styles.label}>TDS</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.circleContainer}>
              <View style={styles.circle}>
                <Text style={styles.circleText}>{latestData.turbidity}</Text>
              </View>
              <Text style={styles.label}>Turbidity</Text>
            </View>
            <View style={styles.circleContainer}>
              <View style={styles.circle}>
                <Text style={styles.circleText}>{latestData.waterflow}</Text>
              </View>
              <Text style={styles.label}>Water Flow</Text>
            </View>
          </View>
        </View>
      ) : (
        <Text style={styles.noDataText}>Tidak ada data</Text>
      )}
    </View>
  );
};

export default FetchData;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    width: '100%',
    position: 'relative', // Ensure the vertical line is positioned correctly
  },
  dataContainer: {
    width: '95%',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    marginVertical: 10, // Space between rows
  },
  circleContainer: {
    alignItems: 'center',
    marginHorizontal: 35,
  },
  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  circleText: {
    fontSize: 36,
    color: '#fff',
    fontWeight: 'bold',
  },
  label: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
  },
  noDataText: {
    fontSize: 20,
    color: COLORS.gray,
    textAlign: 'center',
  },
});
