
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  "projectId": "seva-setu-fwt35",
  "appId": "1:25160714332:web:e6401e143618a45c6e3e99",
  "storageBucket": "seva-setu-fwt35.firebasestorage.app",
  "apiKey": "AIzaSyDnik4cKuGl7P2TxWlNewqpjiPd6t1R0VM",
  "authDomain": "seva-setu-fwt35.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "25160714332"
};

// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const auth = getAuth(app);

export { app, auth };
