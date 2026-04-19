import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAC-cJhndHUQ92ZV25seCPHxPvVbAENOF4",
  authDomain: "globeguide-9801a.firebaseapp.com",
  projectId: "globeguide-9801a",
  storageBucket: "globeguide-9801a.firebasestorage.app",
  messagingSenderId: "584713395905",
  appId: "1:584713395905:web:434266ef6a3025196f3e40",
  measurementId: "G-RS85T0NP6L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);
export default app;