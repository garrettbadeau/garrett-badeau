import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAkSXf677Lw87iLcNvvVksW2o92WQfAuss",
  authDomain: "garrett-badeau.firebaseapp.com",
  projectId: "garrett-badeau",
  storageBucket: "garrett-badeau.firebasestorage.app",
  messagingSenderId: "220391954245",
  appId: "1:220391954245:web:17a872635b92127fbc902c",
  measurementId: "G-NJJBQNJJ09",
};

export function initAnalytics() {
  const app = initializeApp(firebaseConfig);
  isSupported().then((supported) => {
    if (supported) {
      getAnalytics(app);
    }
  });
}
