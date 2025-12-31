import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import App from './App.vue'
import router from './router'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey : "AIzaSyARS99iObaBur4lmmDbpYLAl6h2KJ1Immw" , 
  authDomain : "vue-firebase-tutorial-3c1a9.firebaseapp.com" , 
  projectId : "vue-firebase-tutorial-3c1a9" , 
  storageBucket : "vue-firebase-tutorial-3c1a9.firebasestorage.app" , 
  messagingSenderId : "446605051326" , 
  appId : "1:446605051326:web:66cefdbb38d8c6fdc5a5ef" 
};

// Initialize Firebase
const FirebaseApp = initializeApp(firebaseConfig);

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
