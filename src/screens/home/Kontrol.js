import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../../constants';
import { fetchProtectedData, WS_BASE_URL, fetchSwitchStatus, fetchSelectorData } from '../../../api';

const Kontrol = () => {
  const [uid, setUid] = useState(null);
  const [error, setError] = useState(null);
  const [switchState, setSwitchState] = useState({});
  const [isSmartDrinkerAutomatic, setIsSmartDrinkerAutomatic] = useState(false); // State for Smart Drinker mode
  const wsRef = useRef(null);
  const reconnectAttemptsRef = useRef(0);
  const [loadingSwitch, setLoadingSwitch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [servos, setServos] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const result = await fetchProtectedData();
        console.log('User data:', result);
        setUid(result.id);
        setLoading(false);
      } catch (e) {
        console.error('Failed to fetch data:', e);
        setError('Failed to fetch data');
        setLoading(false);
      }
    };

    getData();
  }, []);

  // useEffect(() => {
  //   if (uid) {
  //     fetchSwitchStatus(uid)
  //       .then((data) => setServos(data.switches))
  //       .catch((error) => setError('Failed to fetch switch status'));
  //   }
  // }, [uid]);


  useEffect(() => {
    if (uid) {
      // Fetch Switch Status
      fetchSwitchStatus(uid)
        .then((data) => setServos(data.switches))  // Assuming data has "switches" key
        .catch((error) => setError('Failed to fetch switch status'));
  
      // Fetch Selector (Smart Drinker Mode)
      fetchSelectorData(uid)
        .then((data) => {
          // Update the mode based on the selector received
          setIsSmartDrinkerAutomatic(data.selector === 'automatic');
        })
        .catch((error) => setError('Failed to fetch selector data'));
    }
  }, [uid]);

  useEffect(() => {
    let isActive = true;
  
    const connectWebSocket = () => {
      if (!uid) return;
  
      if (wsRef.current) {
        wsRef.current.close();
      }
  
      const ws = new WebSocket(`${WS_BASE_URL}/ws/${uid}?source=aplikasi`);
      wsRef.current = ws;
  
      ws.onopen = () => {
        console.log('WebSocket connected');
      };
  
      ws.onmessage = (event) => {
        console.log('Message received:', event.data);
        try {
          const receivedData = JSON.parse(event.data);
  
          if (receivedData.data) {
            // Update switchState directly with received data
            setSwitchState(receivedData.data);
  
            // Optionally, update servos state as well if needed (depends on how you want to sync)
            setServos(receivedData.data);
          }

          // Mengecek apakah data yang diterima memiliki key 'selector' dan memprosesnya
          if (receivedData.selector !== undefined) {
            // Update mode Smart Drinker berdasarkan data selector yang diterima
            setIsSmartDrinkerAutomatic(receivedData.selector === 'automatic');
          }
  
          console.log('Processed data:', receivedData);
        } catch (error) {
          console.error('Failed to parse message:', error);
          console.log('Received non-JSON message:', event.data);
        }
      };
  
      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };
  
      ws.onclose = (event) => {
        console.log('WebSocket closed, reconnecting...', event.reason);
        if (isActive) {
          setTimeout(connectWebSocket, 3000);
        }
      };
    };
  
    if (uid) {
      connectWebSocket();
    }
  
    return () => {
      isActive = false;
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [uid]);
  
  const handleSwitchToggle = (servoId) => {
    setLoadingSwitch(servoId); // Menunjukkan bahwa switch sedang diubah statusnya
  
    // Mengubah status servo di state
    setServos((prevServos) => {
      const updatedServos = prevServos.map((servo) => {
        if (servo.id === servoId) {
          return { ...servo, status: !servo.status }; // Toggle status
        }
        return servo;
      });
  
      // Send update to WebSocket
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        const message = {
          type: 'control',
          uid,
          switches: updatedServos.map((servo) => ({ id: servo.id, status: servo.status })),
        };
        wsRef.current.send(JSON.stringify(message));
        console.log('Message sent to WebSocket:', message);
      }
  
      // Kembalikan state yang telah diubah
      console.log(updatedServos);
      return updatedServos;
    });
  
    // Set loading selesai setelah beberapa saat (misalnya 3 detik)
    setTimeout(() => setLoadingSwitch(null), 3000);
  
    // Berikan alert untuk menampilkan status terbaru
    // Alert.alert(
    //   "Switch Updated",
    //   `Servo ${servoId} sekarang ${!servos.find(servo => servo.id === servoId)?.status ? 'On' : 'Off'}`,
    //   [{ text: "OK", onPress: () => console.log("Alert closed") }],
    //   { cancelable: false }
    // );
  };
  


  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0072FF', '#00C6FF']}
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <Icon name="cog" size={30} color="#FFFFFF" style={styles.headerIcon} />
          <Text style={styles.headerText}>Kontrol</Text>
        </View>
      </LinearGradient>

      <View style={styles.modeToggleContainer}>
        <Text style={styles.modeLabel}>Mode Smart Drinker: </Text>
        <TouchableOpacity
          style={[
            styles.modeToggleButton,
            isSmartDrinkerAutomatic ? styles.automaticMode : styles.manualMode
          ]}
          onPress={() => {}}
          disabled={true} // Button is disabled, cannot be pressed
        >
          <Text style={styles.modeToggleText}>
            {isSmartDrinkerAutomatic ? 'Otomatis' : 'Manual'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.switchContainer}>
        {servos.map((servo) => (
          <View key={servo.id} style={styles.buttonWrapper}>
            <Text style={styles.switchLabel}>{`Servo ${servo.id}`}</Text>
            <TouchableOpacity
            style={[styles.button, styles.switchButton, servo.status ? styles.buttonOn : styles.buttonOff]}
            onPress={() => {
              if (!isSmartDrinkerAutomatic) { // Only allow pressing in manual mode
                handleSwitchToggle(servo.id);
              }
            }}
            disabled={isSmartDrinkerAutomatic} // Disable the button in automatic mode
          >
              {loadingSwitch === servo.id ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={styles.switchStatus}>{servo.status ? 'On' : 'Off'}</Text>
              )}
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
};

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
  },
  modeToggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  modeLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  modeToggleButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  automaticMode: {
    backgroundColor: '#4CAF50',
  },
  manualMode: {
    backgroundColor: '#f44336',
  },
  modeToggleText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  switchContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 10,
  },
  buttonWrapper: {
    width: '40%',
    margin: '5%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    elevation: 5,
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: COLORS.gradientForm,
  },
  button: {
    width: '80%',
    height: 40,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  buttonOn: {
    backgroundColor: '#4CAF50',
  },
  buttonOff: {
    backgroundColor: '#f44336',
  },
  buttonLoading: {
    backgroundColor: '#B0BEC5',
  },
  switchLabel: {
    color: '#000',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  switchStatus: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  modeToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',       // Mengatur elemen agar terpusat secara horizontal
    marginVertical: 10,
  },
  modeLabel: {
    fontSize: 20,
    marginRight: 10,
    fontWeight: 'bold',
  },
  modeToggleButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  automaticMode: {
    backgroundColor: '#28a745', // Green for automatic mode
    borderColor: '#218838',
    borderWidth: 1,
  },
  manualMode: {
    backgroundColor: '#ffc107', // Yellow/Orange for manual mode
    borderColor: '#e0a800',
    borderWidth: 1,
  },
  modeToggleText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
  },
});

export default Kontrol;
