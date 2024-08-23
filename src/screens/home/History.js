import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView, TouchableOpacity, Pressable, ActivityIndicator, Modal, Button  } from 'react-native';
import { COLORS, ROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';
import { API_URL, fetchProtectedData } from '../../../api';

const History = () => {
  const [uid, setUid] = useState(null);
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false); // State untuk modal
  const [selectedSensor, setSelectedSensor] = useState(null);
  const [filter, setFilter] = useState('day');

  // Fetch UID once when the component mounts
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

  // Fetch report data whenever the UID or filter changes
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

  const openModal = (item) => {
    setSelectedSensor(item); // Set data sensor yang dipilih
    setModalVisible(true); // Buka modal
  };

  const renderItem = ({ item }) => {
    const values = reportData[item];

    return (
      <TouchableOpacity
        style={styles.itemContainer}
        onPress={() => openModal(item)} // Buka modal saat kontainer diklik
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
      <LinearGradient
        colors={['#0072FF', '#00C6FF']}
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <Icon name="history" size={30} color="#FFFFFF" style={styles.headerIcon} />
          <Text style={styles.headerText}>History</Text>
        </View>
      </LinearGradient>
      <View style={styles.filterContainer}>
        <Pressable
          style={[
            styles.filterSegment,
            filter === 'day' && styles.activeSegment
          ]}
          onPress={() => setFilter('day')}
        >
          <Text style={styles.filterText}>Hari</Text>
        </Pressable>
        <Pressable
          style={[
            styles.filterSegment,
            filter === 'week' && styles.activeSegment
          ]}
          onPress={() => setFilter('week')}
        >
          <Text style={styles.filterText}>Minggu</Text>
        </Pressable>
        <Pressable
          style={[
            styles.filterSegment,
            filter === 'month' && styles.activeSegment
          ]}
          onPress={() => setFilter('month')}
        >
          <Text style={styles.filterText}>Bulan</Text>
        </Pressable>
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

      {/* Modal untuk menampilkan detail sensor */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{selectedSensor?.toUpperCase()}</Text>
            <Text style={styles.modalText}>Detail informasi sensor akan ditampilkan di sini.</Text>
            <Button title="Close" onPress={() => setModalVisible(false)} />
          </View>
        </View>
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
  timestampText: {
    fontSize: 18,
    color: COLORS.grey,
    marginTop: 8,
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
    backgroundColor: '#e0e0e0', // Default inactive button color
  },
  activeSegment: {
    backgroundColor: '#fff', // Active button color
  },
  filterText: {
    fontSize: 16,
    color: '#000',
  },
  notFound: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
  },
});
