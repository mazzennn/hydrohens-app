import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, SafeAreaView, ScrollView, Dimensions, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../constants'; // Pastikan ini adalah jalur yang benar
import { fetchProtectedData, WS_BASE_URL } from '../../../api'; // Pastikan ini adalah jalur yang benar
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

const Home = () => {
  const [data, setData] = useState(null);
  const [latestData, setLatestData] = useState({ pH: null, TDS: null, turbidity: null, temperature: null });
  const [uid, setUid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState('');
  const [userData, setUserData] = useState('');
  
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
          <View style={styles.row}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Tingkat pH</Text>
              <Text style={styles.cardValue}>
                {latestData.pH !== null ? `${latestData.pH}` : '-'}
              </Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>TDS</Text>
              <Text style={styles.cardValue}>
                {latestData.TDS !== null ? `${latestData.TDS} ppm` : '-'}
              </Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Kekeruhan Air</Text>
              <Text style={styles.cardValue}>
                {latestData.turbidity !== null ? `${latestData.turbidity} NTU` : '-'}
              </Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Suhu</Text>
              <Text style={styles.cardValue}>
                {latestData.temperature !== null ? `${latestData.temperature} °C ` : '-'}
              </Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Aliran Air</Text>
              <Text style={styles.cardValue}>-</Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Tinggi air Tangki</Text>
              <Text style={styles.cardValue}>-</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Tinggi Katup A</Text>
              <Text style={styles.cardValue}>-</Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Tinggi Katup B</Text>
              <Text style={styles.cardValue}>-</Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Tinggi Katup C</Text>
              <Text style={styles.cardValue}>-</Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Tinggi Katup D</Text>
              <Text style={styles.cardValue}>-</Text>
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
    backgroundColor: '#f5f5f5',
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
    paddingBottom: 80,
    padding: 16,
  },
  weatherContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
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
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  icon: {
    marginRight: 8,
    color: COLORS.primary,
  },
  temperatureText: {
    color: COLORS.primary,
    fontSize: 25,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  weatherMainText: {
    fontSize: 22,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  dataContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 15,
  },
  card: {
    width: width * 0.4,
    backgroundColor: 'black',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
  },
  cardValue: {
    fontSize: 26,
    color: 'white',
    fontWeight: 'bold',
    marginTop: 10,
  },
  latestQuality: {
    alignItems: 'center',
    justifyContent: 'center', 
    marginVertical: 20,
    backgroundColor: 'black',
    borderRadius: 10,
    padding: 20, 
    marginHorizontal: 10, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    fontSize: 18,
    color: 'white'
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
