// Import the functions you need from the SDKs you need
import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAe0ksDKgf_R0k2D64LK8Pj55le1VlaeNE",
  authDomain: "campuslink-1d452.firebaseapp.com",
  projectId: "campuslink-1d452",
  storageBucket: "campuslink-1d452.firebasestorage.app",
  messagingSenderId: "658940443013",
  appId: "1:658940443013:web:268d0d6e1c4822b80e2cec"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
  export {db}