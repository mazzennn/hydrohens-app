import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'

const EditProfile = () => {
    const [image, setImage] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [transferred, setTransferred]= useState(0);
    const [userData, setUsetData] = useState(null);

    const handleUpdate = () => {
        
    }
  return (
    <View>
      <Text>EditProfile</Text>
    </View>
  )
}

export default EditProfile

const styles = StyleSheet.create({})