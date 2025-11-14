// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDe9EsnCVHad3_ZHBJYaRtxv6zrmPoEseA",
  authDomain: "assignment-9-2a1b6.firebaseapp.com",
  projectId: "assignment-9-2a1b6",
  storageBucket: "assignment-9-2a1b6.firebasestorage.app",
  messagingSenderId: "273085666329",
  appId: "1:273085666329:web:ca941c55479e1527ef4688"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);