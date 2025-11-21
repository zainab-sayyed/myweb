// database/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCXRDY6m8KT6dzi44xUvdNz56pY8NuPLPg",
  authDomain: "my-web-f7278.firebaseapp.com",
  projectId: "my-web-f7278",
  storageBucket: "my-web-f7278.appspot.com",
  messagingSenderId: "645977011603",
  appId: "1:645977011603:web:a017baecb115e730e22466",
};

const app = initializeApp(firebaseConfig);

const auth =
  Platform.OS === "web"
    ? getAuth(app)
    : initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });

const db = getFirestore(app);

export { app, auth, db };
