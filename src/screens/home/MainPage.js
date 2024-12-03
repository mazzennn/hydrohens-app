import React from 'react';
import { View, Text, FlatList, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../../constants';

const { width } = Dimensions.get('window');

const MainPage = ({ data }) => {
  const { pH, TDS, turbidity, temperature, flow_sensor, water_volume } = data || {};

  return (
<View style={styles.container}>
  <View style={styles.dataContainer}>
    <View style={styles.row}>
      <View style={styles.card}>
        <View style={styles.cardTitleContainer}>
          <Text style={styles.cardTitle}>Tingkat pH</Text>
        </View>
        <Text style={styles.cardValue}>
          {pH == null ? '-' : `${parseFloat(pH).toFixed(2)}`}
        </Text>
      </View>
      <View style={styles.card}>
        <View style={styles.cardTitleContainer}>
          <Text style={styles.cardTitle}>TDS</Text>
        </View>
        <Text style={styles.cardValue}>
          {TDS == null ? '-' : `${parseFloat(TDS).toFixed(1)} ppm`}
        </Text>
      </View>
    </View>
    <View style={styles.row}>
      <View style={styles.card}>
        <View style={styles.cardTitleContainer}>
          <Text style={styles.cardTitle}>Turbidity</Text>
        </View>
        <Text style={styles.cardValue}>
          {turbidity == null ? '-' : `${parseFloat(turbidity).toFixed(1)} NTU`}
        </Text>
      </View>
      <View style={styles.card}>
        <View style={styles.cardTitleContainer}>
          <Text style={styles.cardTitle}>Temperatur</Text>
        </View>
        <Text style={styles.cardValue}>
          {temperature == null ? '-' : `${parseFloat(temperature).toFixed(2)} °C`}
        </Text>
      </View>
    </View>
    <View style={styles.row}>
      <View style={styles.card}>
        <View style={styles.cardTitleContainer}>
          <Text style={styles.cardTitle}>Aliran Air</Text>
        </View>
        <Text style={styles.cardValue}>
          {flow_sensor == null ? '-' : `${parseFloat(flow_sensor).toFixed(2)}`}
        </Text>
      </View>
      <View style={styles.card}>
        <View style={styles.cardTitleContainer}>
          <Text style={styles.cardTitle}>Volume</Text>
        </View>
        <Text style={styles.cardValue}>
          {water_volume == null ? '-' : `${parseFloat(water_volume).toFixed(2)}`}
        </Text>
      </View>
    </View>
  </View>
</View>

  );
};

const styles = StyleSheet.create({ 
  dataContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  card: {
    width: width * 0.4,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 0,
    alignItems: 'center',
    marginStart: 0,
    marginSEnd: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: COLORS.gradientForm,
  },
  cardTitleContainer: {
    width: '100%',
    backgroundColor: COLORS.gradientForm, // Warna background untuk cardTitle
    borderTopLeftRadius: 7,
    borderTopRightRadius: 7,
    paddingVertical: 5,
  },
  cardTitle: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  cardValue: {
    fontSize: 24,
    color: '#000',
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
  },
});

export default MainPage;
