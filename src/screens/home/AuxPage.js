import React from 'react';
import { View, Text, FlatList, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../constants';

const { width } = Dimensions.get('window');

const AuxPage = ({ data }) => {
  // Mengubah data menjadi array key-value pair
  const valveData = Object.keys(data).map((key) => ({
    id: key.toUpperCase(), // Menggunakan key sebagai ID (misalnya 'A', 'B', dll.)
    value: data[key], // Menggunakan value yang dikirim dari WebSocket
  }));
  
    // Fungsi untuk merender setiap item (katup)
    const renderValveCard = ({ item }) => (
      <View style={styles.card}>
        <View style={styles.cardTitleContainer}>
        <Text style={styles.cardTitle}>Ketersediaan {item.id.toString().toLowerCase()}</Text>

        </View>
        <Text style={styles.cardValue}>
          {item.value !== null
            ? `${(((10 - parseFloat(item.value)) / (4)) * 100).toFixed(2)}%`
            : '-'}
        </Text>

      </View>
    );
    
  return (
    <View style={styles.container}>
      {valveData.length === 0 ? (
        <Text style={styles.emptyMessage}>Belum ada sensor yang terpasang</Text>
      ) : (
        <FlatList
          data={valveData}
          renderItem={renderValveCard}
          keyExtractor={(item) => item.id}
          numColumns={2} // Jumlah kolom dalam satu baris
          contentContainerStyle={styles.dataContainer}
          scrollEnabled={false} // Nonaktifkan scroll di FlatList
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  dataContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  card: {
    width: width * 0.4,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 0,
    alignItems: 'center',
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 2,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: COLORS.gradientForm,
  },
  cardTitle: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  cardTitleContainer: {
    width: '100%',
    backgroundColor: COLORS.gradientForm, // Warna background untuk cardTitle
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    paddingVertical: 5,
  },
  cardValue: {
    fontSize: 30,
    color: '#000',
    fontWeight: 'bold',
    margin: 5,
  },
  emptyMessage: {
    fontSize: 18,
    color: '#555',
    textAlign: 'center',
    marginVertical: 20,
    fontWeight: 'bold',
  },
});

export default AuxPage;
