import React from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import SensorGraph from './SensorGraph';

// Data sensor yang akan ditampilkan
const data = [
  { id: '1', sensor: 'TDS', value: '150 ppm', timestamp: '2024-08-07 10:00' },
  { id: '2', sensor: 'Suhu', value: '25°C', timestamp: '2024-08-07 10:00' },
  { id: '3', sensor: 'pH', value: '7.0', timestamp: '2024-08-07 10:00' },
  { id: '4', sensor: 'Turbidity', value: '3 NTU', timestamp: '2024-08-07 10:00' },
  { id: '5', sensor: 'Water Flow', value: '12 L/min', timestamp: '2024-08-07 10:00' },
  { id: '6', sensor: 'Water Level', value: '2.5 m', timestamp: '2024-08-07 10:00' },
];

// Komponen item yang menampilkan data sensor
const HistoryItem = ({ item }) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={() => navigation.navigate('DetailPage', { sensor: item.sensor })}
    >
      <Text style={styles.sensorText}>{item.sensor}</Text>
      <Text style={styles.valueText}>{item.value}</Text>
      <Text style={styles.timestampText}>{item.timestamp}</Text>
    </TouchableOpacity>
  );
};

// Komponen utama untuk menampilkan riwayat sensor
const History = () => (
  <SafeAreaView style={styles.container}>
    <View style={styles.header}>
      <Text style={styles.headerText}>History</Text>
    </View>
    <SensorGraph/>
    <FlatList
      data={data}
      renderItem={({ item }) => <HistoryItem item={item} />}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.contentContainer}
    />
  </SafeAreaView>
);

export default History;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: COLORS.primary,
    shadowColor: '#000', // Warna bayangan
    shadowOffset: { width: 0, height: 4 }, // Jarak bayangan
    shadowOpacity: 0.3, // Opacity bayangan
    shadowRadius: 8, // Radius bayangan
    elevation: 8, // Elevation untuk Android
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.white,
    flex: 1,
    textAlign: 'flex-start',
    marginHorizontal: 5,
  },
  contentContainer: {
    paddingBottom: 100, // Ruang ekstra di bawah untuk menghindari overlap dengan BottomTabNavigator
  },
  itemContainer: {
    backgroundColor: COLORS.white,
    padding: 24,
    borderRadius: 12,
    marginVertical: 12,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  sensorText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  valueText: {
    fontSize: 20,
    color: COLORS.secondary,
  },
  timestampText: {
    fontSize: 18,
    color: COLORS.grey,
    marginTop: 8,
  },
});
