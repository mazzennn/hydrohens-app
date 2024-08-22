import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity, Text, ActivityIndicator, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import LinearGradient from 'react-native-linear-gradient'; // Impor LinearGradient
import { COLORS } from '../../constants';
import { fetchProtectedData, WS_BASE_URL, fetchSwitchStatus } from '../../../api';

const Kontrol = () => {
  const [uid, setUid] = useState(null);
  const [error, setError] = useState(null);
  const [switchState, setSwitchState] = useState({});
  const wsRef = useRef(null);
  const reconnectAttemptsRef = useRef(0); // Counter for reconnect attempts
  const [loadingSwitch, setLoadingSwitch] = useState(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;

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

  useEffect(() => {
    if (uid) {
      fetchSwitchStatus(uid)
        .then((data) => setSwitchState(data)) // Data langsung berisi status switch
        .catch((error) => setError('Failed to fetch switch status'));
    }
  }, [uid]);

// WebSocket connection logic
useEffect(() => {
  let isActive = true;  // Flag to track if component is still active

  const connectWebSocket = () => {
    if (!uid) return;

    // Ensure only one WebSocket connection at a time
    if (wsRef.current) {
      wsRef.current.close();
    }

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
          setSwitchState(receivedData.switchState);
        }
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
        setTimeout(connectWebSocket, 3000); // Reconnect after 3 seconds
      }
    };
  };

  if (uid) {
    connectWebSocket();
  }

  return () => {
    // Cleanup on component unmount or uid change
    isActive = false;
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
  };
}, [uid]);


  // Handle switch state changes and send updates via WebSocket
  const handleSwitchChange = (switchName) => {
    setLoadingSwitch(switchName); // Set loading state for the switch

    // Start scale animation
    Animated.spring(scaleAnim, {
      toValue: 1.2,
      friction: 2,
      tension: 40,
      useNativeDriver: true,
    }).start(() => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 2,
        tension: 40,
        useNativeDriver: true,
      }).start();
    });

    setSwitchState((prevState) => {
      const newState = { ...prevState, [switchName]: !prevState[switchName] };
      if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
        const message = { uid, ...newState };
        wsRef.current.send(JSON.stringify(message));
      }
      // Reset loading state after 3 seconds
      setTimeout(() => setLoadingSwitch(null), 3000);
      return newState;
    });

    // Show alert for 3 seconds
    Alert.alert(
      "Switch Updated",
      `Switch ${switchName.replace('switch', '')} is now ${!switchState[switchName] ? 'On' : 'Off'}`,
      [{ text: "OK", onPress: () => console.log("Alert closed") }],
      { cancelable: false }
    );
  };

  return (
    <View style={styles.container}>
      {/* Header with LinearGradient */}
      <LinearGradient
        colors={['#0072FF', '#00C6FF']}
        style={styles.headerGradient}
      >
        <View style={styles.headerContent}>
          <Icon name="cog" size={30} color="#FFFFFF" style={styles.headerIcon} />
          <Text style={styles.headerText}>Kontrol</Text>
        </View>
      </LinearGradient>

      <View style={styles.switchContainer}>
        {['switch1', 'switch2', 'switch3', 'switch4', 'switch5', 'switch6'].map((switchName) => (
          <Animated.View
            key={switchName}
            style={[
              styles.buttonContainer,
              {
                transform: [{ scale: loadingSwitch === switchName ? scaleAnim : 1 }]
              }
            ]}
          >
            <TouchableOpacity
              style={[
                styles.button,
                switchState[switchName] ? styles.buttonOn : styles.buttonOff,
                loadingSwitch === switchName && styles.buttonLoading
              ]}
              onPress={() => handleSwitchChange(switchName)}
              disabled={loadingSwitch === switchName} // Disable button while loading
            >
              <Icon name="tint" size={28} color="#fff" />
              <View style={styles.buttonTextContainer}>
                <Text style={styles.buttonText}>
                  {`Switch ${switchName.replace('switch', '')}`}
                </Text>
                <Text style={styles.switchStatus}>
                  {switchState[switchName] ? 'On' : 'Off'}
                </Text>
              </View>
            </TouchableOpacity>
          </Animated.View>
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
  switchContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    padding: 10,
  },
  buttonContainer: {
    width: '40%',
    margin: '5%',
    aspectRatio: 1, // Ensures square buttons
    borderRadius: 10,
    elevation: 5, // Add slight shadow for modern look
    backgroundColor: '#fff', // White background for modern appearance
  },
  button: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  buttonOn: {
    backgroundColor: '#4CAF50', // Modern green color
  },
  buttonOff: {
    backgroundColor: '#f44336', // Modern red color
  },
  buttonLoading: {
    backgroundColor: '#B0BEC5', // Grey color for loading state
  },
  buttonTextContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  switchStatus: {
    color: '#fff',
    fontSize: 20, // Adjusted to a more modern size
    fontWeight: 'bold',
  },
});

export default Kontrol;
