// src/firebase/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const analytics = getAnalytics(app);
export const googleProvider = new GoogleAuthProvider();

// Add any additional scope you need
googleProvider.addScope("profile");
googleProvider.addScope("email");

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Google sign-in error:", error);
    throw error;
  }
};

// Common error codes to handle
export const friendlyMessages: Record<string, string> = {
  "auth/popup-closed-by-user": "Sign in window was closed",
  "auth/network-request-failed": "Network error. Please check your connection",
  "auth/unauthorized-domain": "This domain is not authorized",
  "auth/operation-not-allowed": "Google sign-in is not enabled",
  "auth/invalid-api-key": "Configuration error - please contact support",
  "auth/user-cancelled": "User Cancel to Sign in",
  default: "Sign in failed. Please try again",
};

export interface AuthError {
  code: string;
  message: string;
  isError: boolean;
}
