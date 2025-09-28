import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../firebase/firebase.config";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
const AuthContext = createContext();
export const useAuth = () => {
  return useContext(AuthContext);
};
const provider = new GoogleAuthProvider();
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  //register
  const registerUser = async (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };
  //login
  const loginUser = async (email, password) => {
    return await signInWithEmailAndPassword(auth, email, password);
  };
  //with goggle
  const signInWithGoogle = async () => {
    return await signInWithPopup(auth, provider);
  };

  //log out
  const logout = () => {
    return signOut(auth);
  };

  //manage user
  useEffect(() => {
    const unsubcribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
      if (user) {
        const { email, name } = user;
        const userData = {
          email,
          username: name,
        };
      }
    });
    return () => unsubcribe();
  }, []);
  const value = {
    currentUser,
    registerUser,
    loginUser,
    signInWithGoogle,
    logout,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
