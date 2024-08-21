import React from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { COLORS, ROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import SensorGraph from './SensorGraph';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';


// Data sensor yang akan ditampilkan
const data = [
  { id: '1', sensor: 'TDS', value: 'Klik untuk melihat Detail Nilai' },
  { id: '2', sensor: 'Suhu', value: 'Klik untuk melihat Detail Nilai' },
  { id: '3', sensor: 'pH', value: 'Klik untuk melihat Detail Nilai'},
  { id: '4', sensor: 'Turbidity', value: 'Klik untuk melihat Detail Nilai'},
  { id: '5', sensor: 'Water Flow', value: 'Klik untuk melihat Detail Nilai'},
  { id: '6', sensor: 'Water Level', value: 'Klik untuk melihat Detail Nilai'},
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
    </TouchableOpacity>
  );
};


const History = () => (
  <SafeAreaView style={styles.container}>
    <LinearGradient
      colors={['#0072FF', '#00C6FF']}
      style={styles.headerGradient}
    >
      <View style={styles.headerContent}>
        <Icon name="history" size={30} color="#FFFFFF" style={styles.headerIcon} />
        <Text style={styles.headerText}>History</Text>
      </View>
    </LinearGradient>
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
    backgroundColor: '#f5f5f5', // Warna latar belakang lembut yang sama dengan halaman Home
  },
  headerGradient: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    elevation: 5,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerIcon: {
    marginRight: 10,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  contentContainer: {
    paddingBottom: 100, // Ruang ekstra di bawah untuk menghindari overlap dengan BottomTabNavigator
  },
  itemContainer: {
    backgroundColor: '#fff',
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
