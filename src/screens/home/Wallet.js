import React from 'react';
import { View, StyleSheet } from 'react-native';
import FetchData from './FetchData';

const Wallet = () => {
  return (
    <View style={styles.container}>
      <View style={styles.dataContainer}>
        <FetchData />
        {/* <View style={styles.helperLineVertical} /> */}
      </View>
    </View>
  );
};

export default Wallet;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  dataContainer: {
    paddingVertical: 20,
    // paddingHorizontal: 15,
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5, // shadow for Android
    shadowColor: '#000', // shadow for iOS
    shadowOffset: { width: 0, height: 2 }, // shadow for iOS
    shadowOpacity: 0.2, // shadow for iOS
    shadowRadius: 5, // shadow for iOS
  },
  helperLineVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '50%',
    width: 1,
    backgroundColor: 'red',
  },
});
