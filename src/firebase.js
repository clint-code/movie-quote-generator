import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';
//import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyC4ea2-ScKHMtv07dl8REDIYfcMbtfC9IU",
  authDomain: "movie-quotes-63ae0.firebaseapp.com",
  projectId: "movie-quotes-63ae0",
  storageBucket: "movie-quotes-63ae0.firebasestorage.app",
  messagingSenderId: "671283877771",
  appId: "1:671283877771:web:d4da3b37b1430f6aa6818e",
  measurementId: "G-J5CDCYVFZD"
};

const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);
export const storage = getStorage(app);
