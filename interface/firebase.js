import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBoX5m3PWFw-COQQmBaAlQdwwEt21Z77Swk",
  authDomain: "oficina-f1cd9.firebaseapp.com",
  projectId: "oficina-f1cd9",
  storageBucket: "oficina-f1cd9.firebasestorage.app",
  messagingSenderId: "48851494728",
  appId: "1:48851494728:web:9420f577dbb78c5116f57d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);