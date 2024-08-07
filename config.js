import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import 'firebase/compat/firestore';
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAzP_kMpvDUAOL7hWmSak0zGUjdTqnenJg",
  authDomain: "coba-react-b54a0.firebaseapp.com",
  databaseURL: "https://coba-react-b54a0-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "coba-react-b54a0",
  storageBucket: "coba-react-b54a0.appspot.com",
  messagingSenderId: "285517163835",
  appId: "1:285517163835:web:0b3eccbca31e03af5f9b1e",
  measurementId: "G-15VY85ZQN9"
};

if (firebase.apps.length === 0) {
  firebase.initializeApp(firebaseConfig)
}

const db = getDatabase();
const auth = firebase.auth();
const firestore = firebase.firestore();
const serverTimestamp = firebase.firestore.FieldValue.serverTimestamp;

export { db, auth, firestore, serverTimestamp };