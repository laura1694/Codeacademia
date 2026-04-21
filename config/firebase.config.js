// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAnj12qcltRjfyDennhkSh7WzR2d034TR0",
  authDomain: "codeacademia-1ca0e.firebaseapp.com",
  projectId: "codeacademia-1ca0e",
  storageBucket: "codeacademia-1ca0e.firebasestorage.app",
  messagingSenderId: "642927449311",
  appId: "1:642927449311:web:806c6e08af5faa849fc56a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db}
