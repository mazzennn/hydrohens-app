import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, Switch } from 'react-native';
import { fetchProtectedData, WS_BASE_URL } from '../../../api';

const WebSocketComponent = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [switchStatus, setSwitchStatus] = useState(false); // Switch status (ON/OFF)
  const [webSocket, setWebSocket] = useState(null); // WebSocket instance
  const [uid, setUid] = useState(null); // UID dari pengguna
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

    // Mendapatkan UID dari data yang dilindungi
    useEffect(() => {
      const getData = async () => {
        try {
          const result = await fetchProtectedData();
          console.log('User data:', result);
          setUid(result.id); // Set UID setelah mendapatkan data pengguna
          setLoading(false);
        } catch (e) {
          console.error('Failed to fetch data:', e);
          setError('Failed to fetch data');
          setLoading(false);
        }
      };
  
      getData();
    }, []);

  // Inisialisasi WebSocket ketika komponen dipasang
  useEffect(() => {
    const ws = new WebSocket(`${WS_BASE_URL}/ws/switch/${uid}`); // Masukkan URL WebSocket

    ws.onopen = () => {
      console.log('WebSocket connected');
      setIsConnected(true);
    };

    ws.onmessage = (event) => {
      const message = event.data;
      console.log('Message from server:', message);
    };

    ws.onclose = () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
    };

    setWebSocket(ws);

    return () => {
      ws.close();
    };
  }, []);

  // Fungsi untuk mengontrol switch
  const toggleSwitch = () => {
    if (!uid) {
      console.error('UID belum tersedia.');
      return;
    }

    const newStatus = !switchStatus; // Ubah status switch
    setSwitchStatus(newStatus);

    // Kirim pesan ke server via WebSocket
    if (webSocket && isConnected) {
      const status = newStatus ? 'ON' : 'OFF'; // Tentukan status ON/OFF
      const data = JSON.stringify({ uid, status });

      webSocket.send(data); // Kirim data ke server
    }
  };

  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (error) {
    return <Text>Error: {error}</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Switch Control</Text>

      <View style={styles.switchContainer}>
        <Text>Status: {switchStatus ? 'ON' : 'OFF'}</Text>
        <Switch
          onValueChange={toggleSwitch}
          value={switchStatus}
        />
      </View>

      <Button
        title={isConnected ? 'Connected' : 'Connecting...'}
        disabled
      />
    </View>
  );
};

export default WebSocketComponent;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
});