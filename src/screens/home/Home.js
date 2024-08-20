import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { io } from 'socket.io-client';
import { db } from '../../../config';
import { ref, onValue } from 'firebase/database';
import { fetchProtectedData } from '../../../api';

const Home = () => {
  const [data, setData] = useState(null);
  const [latestData, setLatestData] = useState({ pH: null, TDS: null, turbidity: null });
  const [uid, setUid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState('');
  const [userData, setUserData] = useState('');

  useEffect(() => {
    const getData = async () => {
      try {
        const result = await fetchProtectedData();
        console.log('User data:', result);
        setUserData(result);
        setUid(result.id); // Set UID setelah mendapatkan data pengguna
        setLoading(false);
      } catch (e) {
        console.error('Failed to fetch data:', e);
        setError('Failed to fetch data');
        setLoading(false);
      }
    };

    getData();
  }, []);

  useEffect(() => {
    if (uid) { // Hanya terhubung jika UID sudah diinisialisasi
      const ws = new WebSocket(`ws://192.168.0.107:8000/ws/${uid}`);

      ws.onopen = () => {
        console.log('Connected to WebSocket');
      };

      ws.onmessage = (event) => {
        console.log('Message received:', event.data); 
        try {
          const receivedData = JSON.parse(event.data);
          setLatestData(receivedData);
        } catch (error) {
          console.error('Failed to parse message:', error);
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket Error:', error);
      };

      ws.onclose = (event) => {
        console.log('WebSocket connection closed:', event.reason);
      };

      return () => {
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.close();
        }
      };
    }
  }, [uid]); // Hanya jalankan useEffect ini jika uid berubah


  useEffect(() => {
    fetch(
      'https://api.openweathermap.org/data/2.5/weather?lat=-6.99306000&lon=110.42083000&appid=db788e185319db384c185cd973bfbe16',
    )
      .then((res) => res.json())
      .then((res) => {
        setData(res);
        if (res && res.name) {
          setLocation(res.name);
        }
        setLoading(false); 
      })
      .catch((err) => console.log(err));
      setLoading(false);
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Monitoring</Text>
        </View>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.weatherContainer}>
          {data ? (
            <View style={styles.weatherInfoContainer}>
              <View style={styles.locationContainer}>
                <Icon name="location-sharp" size={24} color="black" style={styles.icon} />
                <Text style={styles.locationText}>{location}</Text>
              </View>
              <Text style={styles.temperatureText}>
                {(data['main']['temp'] - 273).toFixed(2)}&deg; C
              </Text>
              <Text style={styles.weatherMainText}>{data['weather'][0]['main']}</Text>
            </View>
          ) : null}
        </View>
        <View style={styles.dataContainer}>
          <View style={styles.row}>
            <View style={styles.circle}>
              <Text style={styles.circleText}>Tingkat pH</Text>
              <Text style={styles.circleValue}>
              {latestData.pH !== null ? `${latestData.pH}` : '-'}
              </Text>
            </View>
            <View style={styles.circle}>
              <Text style={styles.circleText}>Total Dissolved Solids</Text>
              <Text style={styles.circleValue}>
              {latestData.TDS !== null ? `${latestData.TDS}` : '-'}
              </Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.circle}>
              <Text style={styles.circleText}>Water Flow</Text>
              <Text style={styles.circleValue}> 30 % </Text>
            </View>
            <View style={styles.circle}>
              <Text style={styles.circleText}>Ketinggian Air</Text>
              <Text style={styles.circleValue}> 30 % </Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.circle}>
              <Text style={styles.circleText}>Turbidity</Text>
              <Text style={styles.circleValue}> 
              {latestData.temperature !== null ? `${latestData.turbidity}` : '-'}
                 </Text>
            </View>
            <View style={styles.circle}>
              <Text style={styles.circleText}>Suhu</Text>
              <Text style={styles.circleValue}>
              {latestData.temperature !== null ? `${latestData.turbidity}` : '-'}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 16,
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
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    flex: 1,
    textAlign: 'flex-start',
    marginHorizontal: 5,
  },
  weatherContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  weatherInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    width: '100%',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 20,
    color: 'black',
  },
  icon: {
    marginRight: 8,
  },
  temperatureText: {
    color: 'black',
    fontSize: 20,
    marginVertical: 10,
  },
  weatherMainText: {
    fontSize: 20,
    color: 'black',
  },
  dataContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 15,
  },
  circle: {
    width: 130,
    height: 130,
    backgroundColor: '#25283d',
    borderRadius: 65, // Setengah dari width dan height
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  circleText: {
    fontSize: 15,
    color: 'white',
    textAlign: 'center',
  },
  circleValue: {
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
    marginTop: 10,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dataContainer: {
    flex: 1,
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 15,
    paddingVertical: 20,
    paddingHorizontal: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    alignItems: 'center',
    marginBottom: 100,
    alignSelf: 'center', // Memastikan dataContainer berada di tengah horizontal
  },
});

