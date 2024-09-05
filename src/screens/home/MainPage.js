import React from 'react';
import { View, Text, FlatList, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const MainPage = ({ data }) => {
  const { pH, TDS, turbidity, temperature, flow_sensor, water_volume } = data || {};

  return (
    <View style={styles.container}>
      <View style={styles.dataContainer}>
          <View style={styles.row}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Tingkat pH</Text>
                <Text style={styles.cardValue}>
                {pH == null ? '-' : `${pH}`}
              </Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>TDS</Text>
              <Text style={styles.cardValue}>
                { TDS == null ?  '-': `${ TDS} ppm`}
              </Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Kekeruhan Air</Text>
              <Text style={styles.cardValue}>
                {turbidity == null ? '-' : `${turbidity} NTU`}
              </Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Suhu</Text>
              <Text style={styles.cardValue}>
                { temperature == null ?  '-' : `${ temperature} °C `}
              </Text>
            </View>
          </View>
          <View style={styles.row}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Aliran Air</Text>
              <Text style={styles.cardValue}>
                { flow_sensor == null ?  '-' : `${ flow_sensor} `}
              </Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Tinggi air Tangki</Text>
              <Text style={styles.cardValue}>
                { water_volume == null ?  '-' : `${ water_volume} `}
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
    marginVertical: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 15,
  },
  card: {
    width: width * 0.4,
    backgroundColor: 'black',
    borderRadius: 10,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
  },
  cardValue: {
    fontSize: 26,
    color: 'white',
    fontWeight: 'bold',
    marginTop: 10,
  },
});

export default MainPage;
