
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {

  apiKey: "AIzaSyDec1crWsR8e1_6THEnuMVZVsuJvVI0TWc",

  authDomain: "gym-app-da7fd.firebaseapp.com",

  projectId: "gym-app-da7fd",

  storageBucket: "gym-app-da7fd.firebasestorage.app",

  messagingSenderId: "800644081698",

  appId: "1:800644081698:web:d8b91cbad92185e0e6c27b",

  measurementId: "G-FCZZ890C70"

};


export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);


