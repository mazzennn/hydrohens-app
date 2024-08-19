import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Text, Button } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { COLORS } from '../../constants';
import { fetchProtectedData, WS_BASE_URL } from '../../../api';

const Kontrol = () => {
  const [uid, setUid] = useState(null);
  const [error, setError] = useState(null);
  const [switchState, setSwitchState] = useState({});
  const wsRef = useRef(null);
  const reconnectAttemptsRef = useRef(0); // Counter for reconnect attempts

  // Fetch user data and set UID
  useEffect(() => {
      const getData = async () => {
          try {
              const result = await fetchProtectedData();
              console.log('User data:', result);
              setUid(result.id); // Set UID after fetching user data
          } catch (e) {
              console.error('Failed to fetch data:', e);
              setError('Failed to fetch data');
          }
      };

      getData();
  }, []);

  // WebSocket connection logic
  useEffect(() => {
      const connectWebSocket = () => {
          if (!uid) return;

          const ws = new WebSocket(`${WS_BASE_URL}/ws/control/${uid}`);
          wsRef.current = ws;

          ws.onopen = () => {
              console.log('WebSocket connected');
          };

          ws.onmessage = (event) => {
              console.log('Message received:', event.data);
              try {
                  const receivedData = JSON.parse(event.data);
                  if (receivedData.switchState) {
                      setSwitchState(receivedData.switchState); // Update state from MongoDB
                  }
              } catch (error) {
                  console.error('Failed to parse message:', error);
                  console.log('Received non-JSON message:', event.data); // Logging pesan non-JSON
              }
          };

          ws.onerror = (error) => {
              console.error('WebSocket error:', error);
          };

          ws.onclose = (event) => {
            console.log('WebSocket closed, reconnecting...', event.reason);
            setTimeout(connectWebSocket, 3000);  // Reconnect after 3 seconds
          };
      };

      if (uid) {
          connectWebSocket();
      }

      return () => {
          if (wsRef.current) {
              wsRef.current.close();
          }
      };
  }, [uid]);

  // Handle switch state changes and send updates via WebSocket
  const handleSwitchChange = (switchName) => {
      setSwitchState((prevState) => {
          const newState = { ...prevState, [switchName]: !prevState[switchName] };
          if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
              const message = {
                  uid: uid, // Include the uid in the message
                  ...newState,
              };
              wsRef.current.send(JSON.stringify(message));
              Alert.alert(`Pemberian Air Minum Pada ${switchName} Berhasil`);
          }
          return newState;
      });
  };
  

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Kontrol</Text>
      </View>

      <View style={styles.container}>
        <View style={styles.switchContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => handleSwitchChange('switch1')
          }
        >
          <Icon name="tint" size={28} color="#fff" />
          <Text style={styles.buttonText}>{`Switch 1 is ${switchState.switch1 ? 'On' : 'Off'}`}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleSwitchChange('switch2')}
        >
          <Icon name="tint" size={28} color="#fff" />
          <Text style={styles.buttonText}>{`Switch 2 is ${switchState.switch2 ? 'On' : 'Off'}`}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleSwitchChange('switch3')}
        >
          <Icon name="tint" size={28} color="#fff" />
          <Text style={styles.buttonText}>{`Switch 3 is ${switchState.switch3 ? 'On' : 'Off'}`}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleSwitchChange('switch4')}
        >
          <Icon name="tint" size={28} color="#fff" />
          <Text style={styles.buttonText}>{`Switch 4 is ${switchState.switch4 ? 'On' : 'Off'}`}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleSwitchChange('switch5')}
        >
          <Icon name="tint" size={28} color="#fff" />
          <Text style={styles.buttonText}>{`Switch 5 is ${switchState.switch5 ? 'On' : 'Off'}`}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleSwitchChange('switch6')}
        >
          <Icon name="tint" size={28} color="#fff" />
          <Text style={styles.buttonText}>{`Switch 6 is ${switchState.switch6 ? 'On' : 'Off'}`}</Text>
        </TouchableOpacity>
        </View>
      </View>
    </View>

    
  );
};

export default Kontrol;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5', // Latar belakang yang lembut
  },
  header: {
    paddingVertical: 20,
    paddingHorizontal: 15,
    backgroundColor: COLORS.primary, // Warna latar belakang header
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grey, // Garis bawah header
  },
  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  buttonContainer: {
    flex: 1,
    width: '90%',
    alignSelf: 'center', // Memastikan tombol berada di tengah horizontal
    marginTop: 20, // Jarak antara header dan tombol
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary, // Warna tombol konsisten dengan header
    paddingHorizontal: 20, // Menambah padding horizontal
    paddingVertical: 16, // Menambah padding vertical
    borderRadius: 12, // Membuat tombol lebih bulat
    marginVertical: 12, // Menambah jarak antar tombol
    width: '100%',
    justifyContent: 'center', // Menjaga teks tombol berada di tengah
  },
  buttonText: {
    color: '#fff',
    marginLeft: 15,
    fontSize: 20, // Memperbesar ukuran font
    fontWeight: 'bold',
  },
});
