import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import axios from 'axios';
import { LineChart } from 'react-native-chart-kit'; // Example chart library
import { Dimensions } from 'react-native';
import { API_URL  } from '../../../api';

const screenWidth = Dimensions.get('window').width;

const SensorGraph = () => {
    const [data, setData] = useState([]);
    const [uid, setUid] = useState([]);
    const [loading, setLoading] = useState(true);
    const [userData, setUserData] = useState(true);

    useEffect(() => {
      const getData = async () => {
        try {
          const result = await fetchProtectedData();
          console.log('User data:', result);
          setUserData(result);
          setUid(result.id);
          setLoading(false);
        } catch (e) { 
          console.error('Failed to fetch data:', e);
          setLoading(false);
        }
      };
  
      getData();
    }, []);

    useEffect(() => {
        const fetchSensorData = async () => {
            try {
                const response = await axios.get(`${API_URL}/sensor-data?uid=${uid}&days=7`);
                setData(response.data.data);
            } catch (error) {
                console.error('Error fetching sensor data:', error);
            }
        };

        fetchSensorData();
    }, [uid]);

    if (loading) {
      return (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      );
    }
  

    const chartData = {
        labels: data.map(item => item._id),  // Dates
        datasets: [
            {
                data: data.map(item => item.average_value), // Sensor values
            },
        ],
    };

    return (
        <View>
            <LineChart
                data={chartData}
                width={screenWidth}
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
            />
        </View>
    );
};

export default SensorGraph;
