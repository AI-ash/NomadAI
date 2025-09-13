// src/hooks/use-auth-client.tsx
"use client";

import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import {
  User,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  AuthError
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/lib/firebase-client";

// Define a more specific error type for auth functions
type AuthResult = { success: true } | { success: false; error: string };


interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (email: string, pass: string) => Promise<AuthResult>;
  signIn: (email: string, pass: string) => Promise<AuthResult>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const getErrorMessage = (error: unknown): string => {
    if (typeof error === 'object' && error !== null && 'code' in error) {
      const authError = error as AuthError;
      switch (authError.code) {
        case 'auth/email-already-in-use':
          return 'This email is already in use by another account.';
        case 'auth/invalid-email':
          return 'Please enter a valid email address.';
        case 'auth/weak-password':
          return 'The password is too weak. Please use at least 6 characters.';
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
           return 'Invalid email or password. Please try again.';
        default:
          return 'An unexpected error occurred during authentication. Please try again.';
      }
    }
    return 'An unexpected error occurred. Please try again.';
  }

  const signUp = async (email: string, pass: string): Promise<AuthResult> => {
    let user: User | null = null;
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      user = userCredential.user;
    } catch (error) {
      return { success: false, error: getErrorMessage(error) };
    }
    
    // After user is created in Auth, try to create them in Firestore
    try {
        await setDoc(doc(db, "users", user.uid), {
            email: user.email,
            createdAt: serverTimestamp(),
          });
          return { success: true };
    } catch (error) {
        // This can happen if firestore is not enabled.
        console.error("Error saving user to firestore: ", error);
        return { success: false, error: "Your account was created, but we failed to save your user profile. Please contact support." };
    }
  };

  const signIn = async (email: string, pass:string): Promise<AuthResult> => {
    try {
      await signInWithEmailAndPassword(auth, email, pass);
       return { success: true };
    } catch (error) {
      return { success: false, error: getErrorMessage(error) };
    }
  };


  const signOut = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthConsumer = AuthContext.Consumer;
