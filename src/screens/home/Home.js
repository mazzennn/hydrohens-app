import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db } from '../../../config';
import { ref, onValue } from 'firebase/database';

const Home = () => {
  const [data, setData] = useState(null);
  const [latestData, setLatestData] = useState(null);
  const [userUid, setUserUid] = useState('');
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState('');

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
      })
      .catch((err) => console.log(err));
  }, []);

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
    if (!userUid) return;

    const startCountRef = ref(db, 'UsersData/' + userUid + '/readings/');
    const unsubscribe = onValue(startCountRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const keys = Object.keys(data);
        const latestKey = keys[keys.length - 1];
        const latestPost = { id: latestKey, ...data[latestKey] };
        setLatestData(latestPost);
      } else {
        setLatestData(null);
      }
    });

    return () => unsubscribe();
  }, [userUid]);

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
                {latestData ? `${latestData.ph}` : '-'}
              </Text>
            </View>
            <View style={styles.circle}>
              <Text style={styles.circleText}>Total Dissolved Solids</Text>
              <Text style={styles.circleValue}>
                {latestData ? `${latestData.tds}` : '-'}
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
              <Text style={styles.circleValue}> 30% </Text>
            </View>
            <View style={styles.circle}>
              <Text style={styles.circleText}>Suhu</Text>
              <Text style={styles.circleValue}>
                {latestData ? `${latestData.temperature}` : '-'}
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

