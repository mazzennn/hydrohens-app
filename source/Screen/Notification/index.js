import React from "react";
import { View, Text, Image, Button, StyleSheet, Dimensions, SafeAreaView} from "react-native";
import LinearGradient  from "react-native-linear-gradient";

const Notification = () => {
  return(
    <LinearGradient colors={['#2708a0','#3a5683']}>
    <SafeAreaView style={styles.SafeAreaView}>
      <View style={styles.container}>
        <View style={styles.toptitle}>
        <Text style={styles.title}>Notifikasi</Text>
        </View>
        </View>
      </SafeAreaView>
      </LinearGradient>
  );
}
export default Notification;

const styles = StyleSheet.create({
  SafeAreaView:{
    height:60
  },
  container: {
    flex: 1,
    padding: 15,
  },
  toptitle: { 
    flexDirection:'row',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontFamily: "Montserrat-Black",
    color:'#fff'
  },
});