import React, { useState, useEffect} from "react";
import { View, Text, Image, Button, StyleSheet, TouchableOpacity} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Icon from 'react-native-vector-icons/FontAwesome5'

const Activity = () => {
  const [isToggle, setIsToggle] = useState(false);
  const [toggle, setToggle] = useState()
  
  function tambahNilai1()
  {
    setIsToggle(!isToggle);
    if(isToggle){
      setToggle(toggle + 1);
    }
    else{
      setToggle(toggle - 1);
    }
  }

  function tambahNilai2()
  {
    setIsToggle(!isToggle);
    if(isToggle){
      setToggle(toggle + 1);
    }
    else{
      setToggle(toggle - 1);
    }
  }

  function tambahNilai3()
  {
    setIsToggle(!isToggle);
    if(isToggle){
      setToggle(toggle + 1);
    }
    else{
      setToggle(toggle - 1);
    }
  }

  return(
    // <SafeAreaView>
      <View style={styles.container}>
      <View style={styles.toptitle}>
        <Text style={styles.title}>Smart Drinker</Text>
      </View>
        <View style={styles.Touch}>
        <TouchableOpacity
            style={{
              flexDirection:'row',
              backgroundColor: '#fff',
              marginTop:20,
              marginHorizontal:20,
              borderRadius:12,
              paddingVertical:10,
              paddingHorizontal:20,
            }} 
            onPress={() =>tambahNilai1()}>

            <Icon name="heart" solid={isToggle} size={50} color="#25283d"/>
            <View style={{
              justifyContent:'center',
              alignItems:'center',
              flex:1,
            }}>
              <Text style={{fontWeight:'bold', fontSize: 18}}>Saklar Air 1</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.Touch}>
        <TouchableOpacity
            style={{
              flexDirection:'row',
              backgroundColor: '#fff',
              marginTop:20,
              marginHorizontal:20,
              borderRadius:12,
              paddingVertical:10,
              paddingHorizontal:20,
            }} 
            onPress={() =>tambahNilai2()}>

            <Icon name="heart" solid={isToggle} size={50} color="#25283d"/>
            <View style={{
              justifyContent:'center',
              alignItems:'center',
              flex:1,
            }}>
              <Text style={{fontWeight:'bold', fontSize: 18}}>Saklar Air 2</Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.Touch}>
        <TouchableOpacity
            style={{
              flexDirection:'row',
              backgroundColor: '#fff',
              marginTop:20,
              marginHorizontal:20,
              borderRadius:12,
              paddingVertical:10,
              paddingHorizontal:20,
            }} 
            onPress={() =>tambahNilai3()}>

            <Icon name="heart" solid={isToggle} size={50} color="#25283d"/>
            <View style={{
              justifyContent:'center',
              alignItems:'center',
              flex:1,
            }}>
              <Text style={{fontWeight:'bold', fontSize: 18}}>Saklar Air 3</Text>
            </View>
          </TouchableOpacity>
        </View>

    </View>
    // </SafeAreaView>
  );
}

export default Activity;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#98dfea",
    padding: 25
  },
  toptitle: { 
    flexDirection:'row',
  },
  title: {
    marginLeft: 5,
    textAlign: "auto",
    fontSize: 22,
    fontFamily: "Montserrat-Black",
    marginBottom: 20,
  },
  Touch:{
    marginTop: 20
  }
});