import React, { useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider
} from 'firebase/auth';
import auth from '../firebase/firebase.config';
import { AuthContext } from './AuthContext';


const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const googleProvider = new GoogleAuthProvider();

  // Register
  const create = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);

  // Login
  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  // Google Login ✅
  const googleLogin = () => signInWithPopup(auth, googleProvider);

  // Logout
  const signOutUser = () => signOut(auth);

  // Update Profile
  const updateUser = (updateData) =>
    updateProfile(auth.currentUser, updateData);

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const value = { user, create, login, signOutUser, updateUser, googleLogin };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
