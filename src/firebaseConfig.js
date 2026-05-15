// Import the functions you need from the SDKs you need
// not needed in newest version anymore import firebase from "firebase/app";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import firebase from "firebase/compat/app";
import {
    getDocs,
    collection,
    addDoc,
    doc,
    setDoc
} from "firebase/firestore";
import { getFirestore } from 'firebase/firestore';
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyC0Z46pL7ng65B6_C6hVb_YrUnmQARmfw0",
    authDomain: "personal-projects-site.firebaseapp.com",
    projectId: "personal-projects-site",
    storageBucket: "personal-projects-site.firebasestorage.app",
    messagingSenderId: "206571952959",
    appId: "1:206571952959:web:4820c1470e16aae44b918a",
    measurementId: "G-GMYF0NQSB9"
};

// Initialize Firebase
//const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
//firebase.initializeApp(firebaseConfig) 
//initializeApp(firebaseConfig)   
const app = initializeApp(firebaseConfig);

// init services
//export const db = getFirestore(app);
export const db = getFirestore(app)

// collection ref
const colRef = collection(db, 'books')

//export const auth = getAuth(app);
export const auth = getAuth(app)

//get collection data
getDocs(colRef)
    .then((snapshot) =>{
        console.log(snapshot)  
    })