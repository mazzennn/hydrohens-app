import React from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Text } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { COLORS } from '../../constants';

const Kontrol = () => {
  const handleButtonPress = (buttonName) => {
    Alert.alert(`Pemberian Air Minum Pada ${buttonName} Berhasil`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Kontrol</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => handleButtonPress('Katup 1')}
        >
          <Icon name="tint" size={28} color="#fff" />
          <Text style={styles.buttonText}>Beri Air Minum Katup 1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleButtonPress('Katup 2')}
        >
          <Icon name="tint" size={28} color="#fff" />
          <Text style={styles.buttonText}>Beri Air Minum Katup 2</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleButtonPress('Katup 3')}
        >
          <Icon name="tint" size={28} color="#fff" />
          <Text style={styles.buttonText}>Beri Air Minum Katup 3</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleButtonPress('Katup 4')}
        >
          <Icon name="tint" size={28} color="#fff" />
          <Text style={styles.buttonText}>Beri Air Minum Katup 4</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Kontrol;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5', // Latar belakang yang lembut
  },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 15,
    backgroundColor: COLORS.primary, // Warna latar belakang header
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grey, // Garis bawah header
  },
  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  buttonContainer: {
    flex: 1,
    width: '90%',
    alignSelf: 'center', // Memastikan tombol berada di tengah horizontal
    marginTop: 20, // Jarak antara header dan tombol
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary, // Warna tombol konsisten dengan header
    paddingHorizontal: 20, // Menambah padding horizontal
    paddingVertical: 16, // Menambah padding vertical
    borderRadius: 12, // Membuat tombol lebih bulat
    marginVertical: 12, // Menambah jarak antar tombol
    width: '100%',
    justifyContent: 'center', // Menjaga teks tombol berada di tengah
  },
  buttonText: {
    color: '#fff',
    marginLeft: 15,
    fontSize: 20, // Memperbesar ukuran font
    fontWeight: 'bold',
  },
});
