import React from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { COLORS } from '../../constants';
import { useRoute } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';

const DetailPage = ({ route }) => {
  // Ambil parameter dari rute
  const { sensor } = route.params;

  // Mock data untuk menampilkan informasi tambahan berdasarkan sensor yang dipilih
  const sensorDetails = {
    TDS: {
      description: 'Total Dissolved Solids (TDS) mengukur jumlah padatan terlarut dalam air.',
      optimalRange: '150-300 ppm',
    },
    Suhu: {
      description: 'Suhu mengukur temperatur air.',
      optimalRange: '20-30°C',
    },
    pH: {
      description: 'pH mengukur tingkat keasaman air.',
      optimalRange: '6.5-8.5',
    },
    Turbidity: {
      description: 'Turbidity mengukur kekeruhan air.',
      optimalRange: '0-5 NTU',
    },
    'Water Flow': {
      description: 'Water Flow mengukur laju aliran air.',
      optimalRange: '10-20 L/min',
    },
    'Water Level': {
      description: 'Water Level mengukur ketinggian air di dalam tangki atau sungai.',
      optimalRange: '2-4 m',
    },
  };

  const detail = sensorDetails[sensor] || {
    description: 'Data tidak tersedia untuk sensor ini.',
    optimalRange: '-',
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#0072FF', '#00C6FF']}
        style={styles.headerGradient}
      >
        <Text style={styles.headerText}>{sensor} Detail</Text>
      </LinearGradient>
      <View style={styles.content}>
        <Text style={styles.sensorName}>{sensor}</Text>
        <Text style={styles.sensorDescription}>{detail.description}</Text>
        <Text style={styles.sensorOptimalRange}>
          Optimal Range: {detail.optimalRange}
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default DetailPage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerGradient: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    elevation: 5,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  content: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    margin: 20,
    elevation: 4,
  },
  sensorName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 15,
  },
  sensorDescription: {
    fontSize: 18,
    color: COLORS.grey,
    marginBottom: 10,
  },
  sensorOptimalRange: {
    fontSize: 18,
    color: COLORS.secondary,
  },
});
