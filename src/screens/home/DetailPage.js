// src/screens/DetailPage.js

import React from 'react';
import { View, Text, StyleSheet, Dimensions, ScrollView } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const DetailPage = ({ route }) => {
  const { sensor } = route.params; // Menerima parameter dari navigasi

  // Tentukan data grafik berdasarkan sensor yang dipilih
  const getSensorData = (sensor) => {
    switch (sensor) {
      case 'TDS':
        return [150, 145, 160, 158, 170, 175];
      case 'Suhu':
        return [25, 24.5, 24, 25.5, 26, 26.5];
      case 'pH':
        return [7.0, 7.1, 7.2, 7.0, 6.9, 7.0];
      case 'Turbidity':
        return [3, 3.2, 3.1, 3.0, 2.9, 2.8];
      case 'Water Flow':
        return [12, 13, 11, 14, 12, 13];
      case 'Water Level':
        return [2.5, 2.4, 2.6, 2.5, 2.7, 2.6];
      default:
        return [0];
    }
  };

  const sensorData = {
    labels: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00'],
    datasets: [
      {
        data: getSensorData(sensor),
        strokeWidth: 2,
        color: () => `rgba(134, 65, 244, 1)`,
      },
    ],
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{sensor} Detail</Text>
      <Text style={styles.detail}>Berikut adalah grafik dari sensor {sensor} berdasarkan riwayat data:</Text>
      <LineChart
        data={sensorData}
        width={Dimensions.get('window').width - 40}
        height={220}
        chartConfig={{
          backgroundColor: '#e26a00',
          backgroundGradientFrom: '#fb8c00',
          backgroundGradientTo: '#ffa726',
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          style: {
            borderRadius: 16,
          },
          propsForDots: {
            r: '6',
            strokeWidth: '2',
            stroke: '#ffa726',
          },
        }}
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
      />
    </ScrollView>
  );
};

export default DetailPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  detail: {
    fontSize: 18,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
  },
});
