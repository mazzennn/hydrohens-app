import { ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { deviceHeight, deviceWidth } from './Dimensions'
import { BorderlessButton, TouchableOpacity } from 'react-native-gesture-handler'

const Cards = (name, image) => {
  return (
    <TouchableOpacity style={{marginHorizontal: 10}}>
      <ImageBackground source={image} style={{ height: deviceHeight/5, width: deviceWidth/2 -50}} imageStyle={{borderRadius: 16}} />
    </TouchableOpacity>
  )
}

export default Cards

const styles = StyleSheet.create({})