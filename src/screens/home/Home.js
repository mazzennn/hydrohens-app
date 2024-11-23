import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, SafeAreaView, ScrollView, Dimensions, Animated, Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../constants'; // Pastikan ini adalah jalur yang benar
import { fetchProtectedData, WS_BASE_URL } from '../../../api'; 
import LinearGradient from 'react-native-linear-gradient';
import MainPage from './MainPage';
import AuxPage from './AuxPage';

const { width, height } = Dimensions.get('window');

const Home = () => {
  const [data, setData] = useState(null);
  const [latestData, setLatestData] = useState({ pH: null, TDS: null, turbidity: null, temperature: null });
  const [uid, setUid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState('');
  const [userData, setUserData] = useState('');
  const [sensorData, setSensorData] = useState({ main_sensors: {}, auxiliary_sensors: {} });

  const [filter, setFilter] = useState('main'); // 'main' or 'aux'
  
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    const getData = async () => {
      try {
        const result = await fetchProtectedData();
        console.log('User data:', result);
        setUserData(result);
        setUid(result.id);
        setLoading(false);
      } catch (e) {
        console.error('Failed to fetch data:', e);
        setLoading(false);
      }
    };

    getData();
  }, []);

  useEffect(() => {
    if (uid) {
      const ws = new WebSocket(`${WS_BASE_URL}/ws/${uid}`);

      ws.onopen = () => {
        console.log('Connected to WebSocket');
      };

      ws.onmessage = (event) => {
        console.log('Message received:', event.data); 
        try {
          const receivedData = JSON.parse(event.data);
          setLatestData(receivedData);
          setSensorData(receivedData);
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
  }, [uid]);

  useEffect(() => {
    fetch('https://api.openweathermap.org/data/2.5/weather?lat=-6.99306000&lon=110.42083000&appid=db788e185319db384c185cd973bfbe16')
      .then((res) => res.json())
      .then((res) => {
        setData(res);
        if (res && res.name) {
          setLocation(res.name);
        }
        setLoading(false);
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[COLORS.gradientForm, '#f5f5f5']}
        style={styles.gradientOverlay}
      />
      <LinearGradient
        colors={['#0072FF', '#00C6FF']}
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <Icon name="water" size={30} color="#FFFFFF" style={styles.headerIcon} />
          <Text style={styles.headerText}>Monitoring</Text>
        </View>
      </LinearGradient>
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.weatherContainer}>
          {data ? (
            <View style={styles.weatherInfoContainer}>
              <View style={styles.locationContainer}>
                <Icon name="location-sharp" size={24} color="white" style={styles.icon} />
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
          <Text style={styles.latestQuality}>
            {latestData.quality !== null && latestData.quality !== undefined ? `Indeks Kelayakan: ${latestData.quality.toFixed(2)}` : 'Indeks Kelayakan: -'}
          </Text>
          <View style={styles.filterContainer}>
            {['main', 'aux'].map((type) => (
              <Pressable
                key={type}
                style={styles.filterSegment}
                onPress={() => setFilter(type)}
              >
                <Text style={styles.filterText}>{type === 'main' ? 'Sensor Utama' : 'Sensor Katup'}</Text>
                {filter === type && <View style={styles.activeBorder} />}
              </Pressable>
            ))}
          </View>
          <View style={styles.pageContainer}>
            {filter === 'main' ? (
              <View>
                {sensorData.main_sensors.map((sensor, index) => (
                  <Text key={index}>
                    {sensor.value !== null && sensor.value !== undefined
                      ? `${(sensor.value*100).toFixed(2)} cm` 
                      : 'N/A'}
                  </Text>
                ))}
              </View>
            ) : (
              <View>
                {sensorData.auxiliary_sensors.map((sensor, index) => (
                  <Text key={index}>
                    {sensor.value !== null && sensor.value !== undefined
                      ? `${(sensor.value*100).toFixed(2)} cm` 
                      : 'N/A'}
                  </Text>
                ))}
              </View>
            )}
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
    backgroundColor: '#f5f5f5',
  },
  gradientOverlay: {
    position: 'absolute', // Membuat gradien tetap di atas
    top: 50,
    left: 0,
    right: 0,
    height: height * 0.2, // Hanya mencakup 20% dari layar (sesuaikan sesuai keinginan)
    zIndex: -1, // Pastikan gradien muncul di atas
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
    justifyContent: 'center',
    alignItems: 'center',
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
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    paddingBottom: 60,
    // paddingHorizontal: 16,
  },
  weatherContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    marginVertical: 10,
    width: 0.93 * width,
    elevation: 2,
    paddingVertical: 5.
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
    color: '#000',
  },
  icon: {
    marginRight: 5,
    color: '#000',
  },
  temperatureText: {
    color: '#000',
    fontSize: 25,
    marginVertical: 5,
  },
  weatherMainText: {
    fontSize: 22,
    color: '#000',
  },
  dataContainer: {
    alignItems: 'center',
    Color:'#e0e0e0',
    // marginVertical: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 15,
  },
  latestQuality: {
    alignItems: 'center',
    justifyContent: 'center', 
    marginTop: 10,
    marginBottom: 20,
    backgroundColor:'#000',
    borderRadius: 10,
    padding: 20, 
    marginHorizontal: 10, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterContainer: {
    flexDirection: 'row',
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 3,
    height: 50,
    width: 0.93 * width,
    borderBottomWidth: 1,
    borderColor:'#e0e0e0',
    borderTopStartRadius: 5,
    borderTopEndRadius: 5,
  },
  filterSegment: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  filterText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#555',
  },
  pageContainer: {
    backgroundColor: '#fff',
    borderColor:'#e0e0e0',
    width: 0.93 * width,
    elevation: 3,
    borderBottomWidth: 1,
    borderBottomStartRadius: 5,
    borderBottomEndRadius: 5,
  },
  activeBorder: {
    position: 'absolute',
    bottom: 0,
    height: 2,
    width: '100%',
    backgroundColor: '#555', 
  },
});
