import { createContext, useContext, useEffect, useState } from 'react';
// import { auth, db } from '../firebase';
// import { 
//   onAuthStateChanged, 
//   signInWithPopup, 
//   signOut, 
//   GoogleAuthProvider 
// } from 'firebase/auth';
// import { doc, setDoc, getDoc } from 'firebase/firestore';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function signInWithGoogle() {
    // MOCK SIGN IN
    const mockUser = {
      uid: 'mock-uid-12345',
      displayName: 'Test Devotee',
      email: 'test@example.com',
      photoURL: 'https://i.pravatar.cc/150?img=11'
    };
    setCurrentUser(mockUser);
    return mockUser;
  }

  function logout() {
    setCurrentUser(null);
    return Promise.resolve();
  }

  useEffect(() => {
    // MOCK AUTH STATE: Set mock user immediately if we want to skip login screen entirely.
    // For testing the login screen, we'll keep it null initially.
    setCurrentUser(null);
    setLoading(false);
  }, []);

  const value = {
    currentUser,
    signInWithGoogle,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
