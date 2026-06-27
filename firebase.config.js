
import { initializeApp } from "firebase/app";
import { getDatabase} from "firebase/database";


const firebaseConfig = {
  apiKey: "AIzaSyAQVpdpuJbcKAm10xLkxlVV9dqCbRaTKFg",
  authDomain: "crud-ec93b.firebaseapp.com",
  projectId: "crud-ec93b",
  storageBucket: "crud-ec93b.firebasestorage.app",
  messagingSenderId: "84543145069",
  appId: "1:84543145069:web:5f4caee75ee97c4620eb64"
};


const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
export default db;