# Hydrohens App

Aplikasi mobile (React Native) untuk **Hydrohens**, sistem monitoring kualitas air berbasis IoT. Lewat aplikasi ini kamu bisa memantau data sensor secara real-time (pH, TDS, kekeruhan, suhu), melihat penilaian kelayakan air, mengendalikan perangkat, dan melihat riwayat data.

Backend-nya ada di repo terpisah: [hydrohens-be](https://github.com/mazzennn/hydrohens-be).

## Fitur

- Login, registrasi, edit profil, dan ganti password
- Monitoring sensor real-time lewat WebSocket
- Kontrol switch dan mode Smart Drinker (otomatis/manual)
- Riwayat data dan grafik (harian, mingguan, bulanan)
- Unduh data sebagai CSV

## Teknologi

React Native 0.74 · React Navigation · Redux Toolkit · Axios · react-native-chart-kit · react-native-paper

## Struktur

```
├── App.tsx            # Root aplikasi
├── api.js             # Alamat backend & fungsi pemanggil API
└── src/
    ├── screens/auth   # Splash, login, register
    ├── screens/home   # Home, kontrol, riwayat, profil
    ├── navigations/   # Navigasi
    ├── store/         # Redux
    ├── web_socket/    # Hook WebSocket
    └── components/ · constants/ · assets/
```

## Persiapan

- Node.js 18 atau lebih baru
- Lingkungan React Native untuk Android (Android Studio, JDK 17, Android SDK). Lihat [panduan resmi](https://reactnative.dev/docs/set-up-your-environment).
- Backend [hydrohens-be](https://github.com/mazzennn/hydrohens-be) sudah berjalan

## Menjalankan

### 1. Install dependency

```bash
npm install
```

### 2. Arahkan ke backend

Ubah alamat di `api.js` ke IP komputer yang menjalankan backend (HP dan komputer harus di jaringan yang sama):

```js
const API_URL = 'http://<ip-komputer>:8000';
const WS_BASE_URL = 'ws://<ip-komputer>:8000';
```

Kalau backend dibuka lewat ngrok, pakai `https://…` untuk `API_URL` dan `wss://…` untuk `WS_BASE_URL`.

### 3. Jalankan Metro

```bash
npm start
```

### 4. Jalankan aplikasi (terminal baru)

```bash
npm run android
```

Untuk iOS (khusus macOS), jalankan `cd ios && pod install` sekali, lalu `npm run ios`.

## Menjalankan di HP tanpa kabel USB

1. Sambungkan HP dengan USB sekali, lalu pastikan terdeteksi:

   ```bash
   adb devices
   ```

2. Aktifkan debugging lewat Wi-Fi:

   ```bash
   adb tcpip 5555
   ```

3. Cari IP HP di **Settings → About Phone → Status**, cabut kabel, lalu hubungkan:

   ```bash
   adb connect <ip-hp>:5555
   ```

4. Jalankan aplikasi:

   ```bash
   npm run android
   ```

## Tips

- Muat ulang aplikasi: tekan <kbd>R</kbd> dua kali di emulator, atau buka Developer Menu (<kbd>Ctrl</kbd> + <kbd>M</kbd>) → **Reload**.
- Kalau aplikasi tidak bisa terhubung ke backend, cek IP di `api.js`, pastikan server dijalankan dengan `--host 0.0.0.0`, dan pastikan firewall tidak memblokir port 8000.
