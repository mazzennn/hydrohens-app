import React from "react";
import { View, Text, Image, Button, StyleSheet, Dimensions, SafeAreaView} from "react-native";
import LinearGradient  from "react-native-linear-gradient";

const Home = () => {
  return(
    <LinearGradient colors={['#61045f','#20011f']}>
    <SafeAreaView style={styles.SafeAreaView}>
      <View style={styles.container}>
        <View style={styles.toptitle}>
        <Image style={{width:40, height:40,borderRadius:20}} source={require('../../assets/image/hydrohens-logo.png')}/> 
        <Text style={styles.title}>Monitoring</Text>
        {/* <TouchableOpacity>
        <Icon name="envelope" solid size={30} color="#212121" marginLeft={70} marginTop={10} />
        </TouchableOpacity> */}
        </View>
        <View style={styles.head}>
          {/* <Text style={{marginBottom:50, fontSize:13, fontWeight:'bold', color:'#fff'}}>Halo, Selamat Datang</Text> */}
          <Image style={styles.hydrohensFeatureImage} source={require('../../assets/image/tangki.png')}/>
        </View>
        <Text style={{alignSelf:'center',fontSize:15, fontWeight:'bold', color: '#fff'
          }}>Uraian Kandungan Air dalam Tangki</Text>
        <View style={styles.extrainfo}>
          <View style={styles.info}>
            <Text style={styles.infotext}>Tingkat pH</Text>
            <Text style={styles.infotext2}>6.5</Text> 
          </View>
          <View style={styles.info}>
            <Text style={styles.infotext}>Kekeruhan Air</Text>
            <Text style={styles.infotext2}>73%</Text> 
          </View>
        </View>
        <View style={styles.extrainfo}>
          <View style={styles.info}>
            <Text style={styles.infotext}>Kapasitas Air</Text>
            <Text style={styles.infotext2}>45%</Text> 
          </View>
        </View>
        <View style={styles.extrainfo}>
          <View style={styles.info}>
            <Text style={styles.infotext}>Aliran Air</Text>
            <Text style={styles.infotext2}>40cm³/s</Text> 
          </View>
          <View style={styles.info}>
             <Text style={styles.infotext}>Total Dissolve Solid</Text>
            <Text style={styles.infotext2}>30%</Text> 
          </View>
        </View>
        </View>
      </SafeAreaView>
      </LinearGradient>
  );
}
export default Home;

const styles = StyleSheet.create({
  SafeAreaView:{
    height:285
  },
  container: {
    flex: 1,
    padding: 25,
  },
  toptitle: { 
    flexDirection:'row',
    justifyContent: 'flex-start',
    alignItems:"flex-start",
  },
  title: {
    marginLeft: 50,
    textAlign: "auto",
    fontSize: 22,
    fontFamily: "Montserrat-Black",
    color:'#fff'
  },
  head:{
    marginTop: 20,
    marginBottom: 40,
  },
  hydrohensFeatureImage: {
    height: 130,
    width : 80,
    marginHorizontal: 135,
  },
  extrainfo:{
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 7,
    marginTop: 15,
  },
  info:{
    width:Dimensions.get('screen').width/2.5,
    backgroundColor: '#25283d',
    padding: 10,
    borderRadius:15,
    justifyContent:'center',
  },
  infotext:{
    textAlign:'center',
    fontSize:15,
    fontWeight: 'bold',
    color: '#fff'
  },
  infotext2:{
    textAlign:'center',
    fontSize:15,
    fontWeight: 'bold',
    color: '#f2f85e'
  },
});