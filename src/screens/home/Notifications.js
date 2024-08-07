import React from 'react';
import {StyleSheet, Text, View, FlatList} from 'react-native';
import {COLORS} from '../../constants';

const data = [
  { id: '1', sensor: 'TDS', value: '150 ppm', timestamp: '2024-08-07 10:00' },
  { id: '2', sensor: 'Suhu', value: '25°C', timestamp: '2024-08-07 10:00' },
  { id: '3', sensor: 'pH', value: '7.0', timestamp: '2024-08-07 10:00' },
  { id: '4', sensor: 'Turbidity', value: '3 NTU', timestamp: '2024-08-07 10:00' },
  { id: '5', sensor: 'Water Flow', value: '12 L/min', timestamp: '2024-08-07 10:00' },
  { id: '6', sensor: 'Water Level', value: '2.5 m', timestamp: '2024-08-07 10:00' },
];

const HistoryItem = ({ item }) => (
  <View style={styles.itemContainer}>
    <Text style={styles.sensorText}>{item.sensor}</Text>
    <Text style={styles.valueText}>{item.value}</Text>
    <Text style={styles.timestampText}>{item.timestamp}</Text>
  </View>
);

const Notification = () => {
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={HistoryItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

export default Notification;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.bgColor,
    padding: 16,
  },
  itemContainer: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 8,
    marginVertical: 8,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  sensorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  valueText: {
    fontSize: 16,
    color: COLORS.secondary,
  },
  timestampText: {
    fontSize: 14,
    color: COLORS.grey,
    marginTop: 4,
  },
});
