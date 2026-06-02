import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBCN6KRCPwQ511SDFbY2CguB_NqeGaMcac",
  authDomain: "civic-ai-fa3a0.firebaseapp.com",
  projectId: "civic-ai-fa3a0",
  storageBucket: "civic-ai-fa3a0.firebasestorage.app",
  messagingSenderId: "359059283873",
  appId: "1:359059283873:web:67df106bc17bffe51bf5e0"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);