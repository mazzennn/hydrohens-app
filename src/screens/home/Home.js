import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  ImageBackground,
  ActivityIndicator,
  StyleSheet
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { deviceHeight, deviceWidth } from './Dimensions';
import Cards from './Cards';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db } from '../../../config'; // Pastikan path sesuai dengan konfigurasi Anda
import { ref, onValue } from 'firebase/database';

const Home = () => {
  const [data, setData] = useState();
  const [latestData, setLatestData] = useState(null);
  const [userUid, setUserUid] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      'https://api.openweathermap.org/data/2.5/weather?lat=-6.99306000&lon=110.42083000&appid=db788e185319db384c185cd973bfbe16',
    )
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.log(err));
  }, []);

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
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <View>
      <ImageBackground
        source={require('../../assets/image/backgrou.jpg')}
        style={{ height: deviceHeight, width: deviceWidth }}
        imageStyle={{ opacity: 0.6, backgroundColor: 'black' }}
      />
      <View style={{ position: 'absolute', paddingVertical: 20, paddingHorizontal: 15 }}>
        {data ? (
          <View
            style={{
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: 15,
              height: deviceHeight - 600,
            }}
          >
            <Text style={{ color: 'white', fontSize: 30 }}>Semarang</Text>
            <Text style={{ color: 'white', fontSize: 45, marginTop: 10, marginBottom: 10 }}>
              {(data['main']['temp'] - 273).toFixed(2)}&deg; C
            </Text>
            <Text style={{ fontSize: 30, color: 'white' }}>{data['weather'][0]['main']}</Text>
            <Text></Text>
          </View>
        ) : null}

        <View style={{ height: 350, marginTop: 60, backgroundColor: '#f6f4e4', width: 350 }}>
          <View style={{ justifyContent: 'space-around', flexDirection: 'row' }}>
            <View style={{ width: 150, height: 150, backgroundColor: '#25283d', marginBottom: 15, marginTop: 10 }}>
              <Text style={{ fontSize: 20, color: 'white', textAlign: 'center', marginTop: 10 }}>Tingkat pH</Text>
              <Text style={{ fontSize: 40, color: 'white', textAlign: 'center', marginTop: 20 }}>
                {latestData ? `${latestData.ph}` : 'Loading...'}
              </Text>
            </View>
            <View style={{ width: 150, height: 150, backgroundColor: '#25283d', marginBottom: 15, marginTop: 10 }}>
              <Text style={{ fontSize: 20, color: 'white', textAlign: 'center', marginTop: 10 }}>Total Dissolved Solids</Text>
              <Text style={{ fontSize: 40, color: 'white', textAlign: 'center', marginTop: 20 }}>
                {latestData ? `${latestData.tds}` : 'Loading...'}
              </Text>
            </View>
          </View>

          <View style={{ justifyContent: 'space-around', flexDirection: 'row' }}>
            <View style={{ width: 150, height: 150, backgroundColor: '#25283d', marginBottom: 10, marginTop: 15 }}>
              <Text style={{ fontSize: 20, color: 'white', textAlign: 'center', marginTop: 10 }}>Water Flow</Text>
              <Text style={{ fontSize: 20, color: 'white', marginLeft: 50 }}> 30 % </Text>
              <Text style={{ fontSize: 20, color: 'white', textAlign: 'center', marginTop: 10 }}>Ketinggian Air</Text>
              <Text style={{ fontSize: 20, color: 'white', marginLeft: 50 }}> 30 % </Text>
            </View>
            <View style={{ width: 150, height: 150, backgroundColor: '#25283d', marginBottom: 10, marginTop: 15 }}>
              <Text style={{ fontSize: 20, color: 'white', textAlign: 'center', marginTop: 10 }}>Turbidity</Text>
              <Text style={{ fontSize: 40, color: 'white', textAlign: 'center', marginTop: 20 }}> 30% </Text>
            </View>
          </View>
        </View>
        {/* <Text style={{color: 'white', fontSize: 23, paddingHorizontal:10, marginTop:30,marginBottom: 20}}>
            Hasil Pengujian
          </Text>
          <FlatList 
            horizontal
            data={sensor} 
            renderItem={({item}) => (
              <Cards name={item.name} image={item.image} />
            )} 
          /> */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Home;
