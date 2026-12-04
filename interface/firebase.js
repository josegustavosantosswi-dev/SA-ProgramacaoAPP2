// firebase.js - CORRIGIDO
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "SUA_CHAVE_AQUI - MANTENHA A QUE VOCÊ JÁ TEM",
  authDomain: "oficina-f1cd9.firebaseapp.com",
  projectId: "oficina-f1cd9",
  storageBucket: "oficina-f1cd9.firebasestorage.app",
  messagingSenderId: "48851494728",
  appId: "1:48851494728:web:9420f577dbb78c5116f57d"
};

let db;
try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  console.log("Firebase conectado!");
} catch (e) {
  console.log("Erro ao conectar no Firebase, usando só local: " + e);
  db = null;
}

export { db };