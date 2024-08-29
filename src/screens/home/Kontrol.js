import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import LinearGradient from 'react-native-linear-gradient';
import { COLORS } from '../../constants';
import { fetchProtectedData, WS_BASE_URL, fetchSwitchStatus } from '../../../api';

const Kontrol = () => {
  const [uid, setUid] = useState(null);
  const [error, setError] = useState(null);
  const [switchState, setSwitchState] = useState({});
  const [isSmartDrinkerAutomatic, setIsSmartDrinkerAutomatic] = useState(false); // State for Smart Drinker mode
  const wsRef = useRef(null);
  const reconnectAttemptsRef = useRef(0);
  const [loadingSwitch, setLoadingSwitch] = useState(null);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    if (uid) {
      fetchSwitchStatus(uid)
        .then((data) => setSwitchState(data))
        .catch((error) => setError('Failed to fetch switch status'));
    }
  }, [uid]);

  useEffect(() => {
    let isActive = true;

    const connectWebSocket = () => {
      if (!uid) return;

      if (wsRef.current) {
        wsRef.current.close();
      }

      const ws = new WebSocket(`${WS_BASE_URL}/ws/control/${uid}?source=aplikasi`);
      wsRef.current = ws;

      ws.onopen = () => {
        console.log('WebSocket connected');
      };

      ws.onmessage = (event) => {
        console.log('Message received:', event.data);
        try {
          const receivedData = JSON.parse(event.data);
          if (receivedData.data) {
            setSwitchState(receivedData.data);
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

  const handleSwitchChange = (switchName) => {
    setLoadingSwitch(switchName);

    setSwitchState((prevState) => {
      const newState = { ...prevState, [switchName]: !prevState[switchName] };
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        const message = { uid, ...newState };
        wsRef.current.send(JSON.stringify(message));
      }
      setTimeout(() => setLoadingSwitch(null), 3000);
      return newState;
    });

    Alert.alert(
      "Switch Updated",
      `Saklar ${switchName.replace('switch', '')} sekarang ${!switchState[switchName] ? 'On' : 'Off'}`,
      [{ text: "OK", onPress: () => console.log("Alert closed") }],
      { cancelable: false }
    );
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

      {/* Toggle Button for Smart Drinker Mode */}
      <View style={styles.modeToggleContainer}>
        <Text style={styles.modeLabel}>Mode Smart Drinker: </Text>
        <TouchableOpacity
          style={[styles.modeToggleButton, isSmartDrinkerAutomatic ? styles.automaticMode : styles.manualMode]}
          onPress={() => setIsSmartDrinkerAutomatic(!isSmartDrinkerAutomatic)}
        >
          <Text style={styles.modeToggleText}>
            {isSmartDrinkerAutomatic ? 'Manual' : 'Otomatis'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.switchContainer}>
        {['switch1', 'switch2', 'switch3', 'switch4', 'switch5', 'switch6'].map((switchName) => (
          <View key={switchName} style={styles.buttonWrapper}>
            <Icon name="tint" size={24} color="#000" />
            <Text style={styles.switchLabel}>{`Saklar ${switchName.replace('switch', '')}`}</Text>
            <TouchableOpacity
              style={[
                styles.button,
                switchState[switchName] ? styles.buttonOn : styles.buttonOff,
                loadingSwitch === switchName && styles.buttonLoading
              ]}
              onPress={() => handleSwitchChange(switchName)}
              disabled={!isSmartDrinkerAutomatic || loadingSwitch === switchName} 
            >
              {loadingSwitch === switchName ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={styles.switchStatus}>
                  {switchState[switchName] ? 'On' : 'Off'}
                </Text>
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
});

export default Kontrol;
