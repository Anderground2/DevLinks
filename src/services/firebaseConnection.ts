import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";



const firebaseConfig = {
  apiKey: "AIzaSyANHvohAwXgfWOV-zdi_bi8XXW7Fp3G3kI",
  authDomain: "reactlinks-11589.firebaseapp.com",
  projectId: "reactlinks-11589",
  storageBucket: "reactlinks-11589.firebasestorage.app",
  messagingSenderId: "894489913762",
  appId: "1:894489913762:web:6ab2b89f313357601caafb"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };

