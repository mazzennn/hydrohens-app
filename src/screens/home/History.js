import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, TouchableOpacity, Pressable, ActivityIndicator, Modal, Dimensions, ScrollView, TouchableWithoutFeedback} from 'react-native';
import { COLORS } from '../../constants';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import { LineChart } from 'react-native-chart-kit';
import axios from 'axios';
import { API_URL, fetchProtectedData } from '../../../api';

const History = () => {
  const [uid, setUid] = useState(null);
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedSensor, setSelectedSensor] = useState(null);
  const [GetData, setGetData] = useState([]);
  const [filter, setFilter] = useState('day');
  const [modalLoading, setModalLoading] = useState(false); 


  useEffect(() => {
    const fetchUid = async () => {
      try {
        const result = await fetchProtectedData();
        setUid(result.id);
      } catch (error) {
        console.error('Error fetching UID:', error);
      }
    };

    fetchUid();
  }, []);

  useEffect(() => {
    if (uid) {
      const fetchReportData = async () => {
        try {
          const response = await fetch(`${API_URL}/report-data-date/${uid}?filter=${filter}`);
          const data = await response.json();
          setReportData(data);
        } catch (error) {
          console.error('Error fetching report data:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchReportData();
    }
  }, [uid, filter]);

  const fetchGetData = async (uid, filter) => {
    try {
      const response = await axios.get(`${API_URL}/report-data-graph/${uid}`, {
        params: { filter: filter },
      });
      
      if (response.data && typeof response.data === 'object') {
        const transformedData = Object.entries(response.data).map(([date, values]) => ({
          date,
          ...values,
        }));
        setGetData(transformedData);
        console.log(transformedData);
      } else {
        setGetData([]); 
      }
    } catch (error) {
      console.error('Error fetching sensor data:', error);
      setGetData([]);
    }
  };
  

  const openModal = async (sensorName) => {
    setSelectedSensor(sensorName);
    setModalLoading(true);
    setModalVisible(true);
  
    await fetchGetData(uid, filter);
  
    setModalLoading(false);
  };  

  const renderItem = ({ item }) => {
    const values = reportData[item];
    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => openModal(item)}
      >
        <View style={styles.sensorContainer}>
          <Text style={styles.sensorText}>{item.toUpperCase()}</Text>
          <Text style={styles.valueText}>Average: {values.average.toFixed(2)}</Text>
          <Text style={styles.valueText}>Highest: {values.highest}</Text>
          <Text style={styles.valueText}>Lowest: {values.lowest}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#0072FF', '#00C6FF']} style={styles.headerGradient}>
        <View style={styles.headerContent}>
          <Icon name="history" size={30} color="#FFFFFF" style={styles.headerIcon} />
          <Text style={styles.headerText}>History</Text>
        </View>
      </LinearGradient>

      <View style={styles.filterContainer}>
        {['day', 'week', 'month'].map((period) => (
          <Pressable
            key={period}
            style={[styles.filterSegment, filter === period && styles.activeSegment]}
            onPress={() => setFilter(period)}
          >
            <Text style={styles.filterText}>
              {period === 'day' ? 'Hari' : period === 'week' ? 'Minggu' : 'Bulan'}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.contentContainer}>
        {loading ? (
          <ActivityIndicator size="large" color="#0072FF" />
        ) : reportData && !reportData.error ? (
          <FlatList
            data={Object.keys(reportData)}
            renderItem={renderItem}
            keyExtractor={(item) => item}
            contentContainerStyle={styles.contentContainer}
          />
        ) : (
          <Text style={styles.notFound}>Data belum tersedia</Text>
        )}
      </View>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
          <View style={styles.modalContainer}>
            <TouchableWithoutFeedback onPress={() => {}}>
              <View style={styles.modalContent}>
                <TouchableOpacity style={styles.closeIcon} onPress={() => setModalVisible(false)}>
                  <Icon name="times" size={30} color="red" />
                </TouchableOpacity>

                <Text style={styles.modalTitle}>{selectedSensor?.toUpperCase()}</Text>

                {modalLoading ? (
                  <ActivityIndicator size="large" color="#0072FF" />
                ) : GetData.length > 0 ? (
                  <ScrollView horizontal={true} contentContainerStyle={styles.chartScrollContainer}>
                    <LineChart
                      data={{
                        labels: GetData.map((data) => data.date),
                        datasets: [
                          {
                            data: GetData.map((data) => {
                              if (selectedSensor === 'temperature') return data.temperature || 0;
                              if (selectedSensor === 'pH') return data.pH || 0;
                              if (selectedSensor === 'TDS') return data.TDS || 0;
                              if (selectedSensor === 'turbidity') return data.turbidity || 0;
                            }),
                            color: () => '#0000ff',
                            strokeWidth: 2,
                          },
                        ],
                      }}
                      width={Dimensions.get('window').width * 0.9}
                      height={Dimensions.get('window').height * 0.5}
                      yAxisSuffix={selectedSensor === 'temperature' ? "°C" : ""}
                      chartConfig={{
                        backgroundColor: '#515689',
                        backgroundGradientFrom: '#6697a7',
                        backgroundGradientTo: '#8ccdc2',
                        decimalPlaces: 2,
                        color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                        labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                        style: {
                          borderRadius: 16,
                          shadowColor: '#000',
                          shadowOffset: { width: 0, height: 4 },
                          shadowOpacity: 0.3,
                          shadowRadius: 5,
                          elevation: 4,
                        },
                        propsForDots: {
                          r: '3',
                          strokeWidth: '1',
                          stroke: '#000080',
                        },
                        propsForBackgroundLines: {
                          strokeDasharray: "",
                        },
                      }}
                      withDots={true}
                      bezier={true}
                      fromZero={true}
                      style={{
                        marginVertical: 8,
                        borderRadius: 10,
                        alignSelf: 'center',
                      }}
                      xLabelsOffset={10} 
                      yLabelsOffset={10} 
                      withVerticalLabels={true}
                      withHorizontalLabels={true}
                      formatXLabel={(value) => {
                        const index = GetData.findIndex(data => data.date === value);
                        return index % 2 === 0 ? value : ''; 
                      }}
                    />
                  </ScrollView>
                ) : (
                  <Text>Data tidak tersedia atau sedang diambil...</Text>
                )}
              </View>
            </TouchableWithoutFeedback>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
};

export default History;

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
    paddingBottom: 100,
  },
  itemContainer: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 12,
    marginVertical: 7,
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
    fontSize: 17,
    color: COLORS.secondary,
  },
  filterContainer: {
    flexDirection: 'row',
    marginVertical: 10,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 3,
    marginHorizontal: 50,
  },
  filterSegment: {
    flex: 1,
    paddingVertical: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e0e0e0',
  },
  activeSegment: {
    backgroundColor: '#fff',
  },
  filterText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
  },
  notFound: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 18,
    color: COLORS.primary,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    width: '90%',
  },
  closeIcon: {
    alignSelf: 'flex-end',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 15,
    color: COLORS.primary,
  },
  chartContainer: {
    paddingVertical: 20,
  },
  chartScrollContainer: {
    paddingVertical: 20,
    alignItems: 'center', 
  },  
});
