import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import FetchData from './FetchData';
import Icon from 'react-native-vector-icons/FontAwesome';

const Wallet = () => {
  const handleWaterDispenser = () => {
    Alert.alert('Pemberian air minum otomatis berhasil!');
  };

  const handleButtonPress = (buttonDrinker) => {
    Alert.alert(`${buttonDrinker} button pressed!`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.dataContainer}>
        <FetchData />
        <View style={styles.buttonRow}>
          <Icon.Button
            name="tint"
            backgroundColor="#3b5998"
            onPress={handleWaterDispenser ('Katup 1')}
          >
            Beri Air Minum
          </Icon.Button>
          <Icon.Button
            name="bell"
            backgroundColor="#3b5998"
            onPress={() => handleButtonPress('Katup 2')}
          >
            Notification
          </Icon.Button>
        </View>
        <View style={styles.buttonRow}>
          <Icon.Button
            name="cog"
            backgroundColor="#3b5998"
            onPress={() => handleButtonPress('Katup 3')}
          >
            Settings
          </Icon.Button>
          <Icon.Button
            name="info-circle"
            backgroundColor="#3b5998"
            onPress={() => handleButtonPress('Katup 4')}
          >
            Info
          </Icon.Button>
        </View>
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
    backgroundColor: '#fff',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2, 
    shadowRadius: 5, 
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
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
