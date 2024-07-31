import {
  View,
  Text,
  SafeAreaView,
  FlatList,
  ImageBackground
} from 'react-native'
import React, { useEffect, useState } from 'react'
import { deviceHeight, deviceWidth } from './Dimensions';
import Cards from './Cards';

const Home = () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch('https://api.openweathermap.org/data/2.5/weather?lat=-6.99306000&lon=110.42083000&appid=db788e185319db384c185cd973bfbe16',)
      .then(res => res.json())
      .then(res => setData(res))
      .catch(err => console.log(err))
  }, []);

  // const sensor = [
  //   {
  //     name: 'Total Dissolved Solids',
  //     image: require('../../assets/image/air1.jpg')
  //   },
  //   {
  //     name: 'Kekeruhan',
  //     image: require('../../assets/image/air2.jpg')
  //   },
  //   {
  //     name: 'Aliran Air',
  //     image: require('../../assets/image/air3.jpg')
  //   },
  //   {
  //     name: 'Tingkat pH',
  //     image: require('../../assets/image/air4.jpg')
  //   },
  //   {
  //     name: 'Kapasitas Air',
  //     image: require('../../assets/image/air.jpg')
  //   },
  // ]

  return (
    <View>
      <ImageBackground source={require('../../assets/image/backgrou.jpg')}
        style={{ height: deviceHeight, width: deviceWidth, }} imageStyle={{ opacity: 0.6, backgroundColor: "black" }}
      />
      <View style={{ position: 'absolute', paddingVertical: 20, paddingHorizontal:15 }}>
        {
          data ? <View style={{ flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginTop:15, height: deviceHeight - 600 }}>
            <Text style={{ color: 'white', fontSize: 30 }}>Semarang</Text>
            <Text style={{ color: 'white', fontSize: 45, marginTop:10, marginBottom: 10 }}>{(data['main']['temp'] - 273).toFixed(2)}&deg; C</Text>
            <Text style={{ fontSize: 30, color: 'white' }}>{data['weather'][0]['main']}</Text>
            <Text></Text>
          </View> : null
        }
        
        <View style={{height: 350, marginTop: 60, backgroundColor: '#f6f4e4', width: 350 }}>
          <View style={{justifyContent: 'space-around', flexDirection: 'row'}}>
            <View style={{width:150, height: 150, backgroundColor:'#25283d', marginBottom: 15, marginTop: 10}}>
              <Text style={{fontSize: 20, color: 'white', textAlign: 'center', marginTop: 10}}>Tingkat pH</Text>
              <Text style={{fontSize: 40, color: 'white', textAlign: 'center', marginTop: 20}}> 30% </Text>
            </View>
            <View style={{width:150, height: 150, backgroundColor:'#25283d',marginBottom: 15, marginTop: 10}}>
              <Text style={{fontSize: 20, color: 'white', textAlign: 'center', marginTop: 10}}>Total Dissolved Solids</Text>
              <Text style={{fontSize: 40, color: 'white', textAlign: 'center', marginTop: 5}}> 30% </Text>
            </View>
          </View>

          <View style={{justifyContent: 'space-around', flexDirection: 'row'}}>
            <View style={{width:150, height: 150, backgroundColor:'#25283d', marginBottom: 10, marginTop:15}}>
              <Text style={{fontSize: 20, color: 'white', textAlign: 'center', marginTop: 10}}>Water Flow</Text>
              <Text style={{fontSize: 20, color: 'white', marginLeft: 50}}> 30 % </Text>
              <Text style={{fontSize: 20, color: 'white', textAlign: 'center', marginTop: 10}}>Ketinggian Air</Text>
              <Text style={{fontSize: 20, color: 'white', marginLeft: 50}}> 30 % </Text>
            </View>
            <View style={{width:150, height: 150, backgroundColor:'#25283d',marginBottom: 10, marginTop: 15}}>
              <Text style={{fontSize: 20, color: 'white', textAlign: 'center', marginTop: 10}}>Turbidity</Text>
              <Text style={{fontSize: 40, color: 'white', textAlign: 'center', marginTop: 20}}> 30% </Text>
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
export default Home;