import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDTgngUIgp78dVHt-H9MYYgJMBTQcx3V64",
  authDomain: "hackathon-7f935.firebaseapp.com",
  projectId: "hackathon-7f935",
  storageBucket: "hackathon-7f935.firebasestorage.app",
  messagingSenderId: "613293633861",
  appId: "1:613293633861:web:740dfc5dcc0b22569a8e2c",
  measurementId: "G-HVS24E907W"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export { auth, db };
