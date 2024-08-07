import React from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Text } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import FetchData from './FetchData';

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
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleWaterDispenser('Katup 1')}
          >
            <Icon name="tint" size={20} color="#fff" />
            <Text style={styles.buttonText}>Beri Air Minum</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleButtonPress('Katup 2')}
          >
            <Icon name="bell" size={20} color="#fff" />
            <Text style={styles.buttonText}>Notification</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleButtonPress('Katup 3')}
          >
            <Icon name="cog" size={20} color="#fff" />
            <Text style={styles.buttonText}>Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => handleButtonPress('Katup 4')}
          >
            <Icon name="info-circle" size={20} color="#fff" />
            <Text style={styles.buttonText}>Info</Text>
          </TouchableOpacity>
        </View>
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
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3b5998',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  buttonText: {
    color: '#fff',
    marginLeft: 10,
    fontSize: 16,
  },
});


