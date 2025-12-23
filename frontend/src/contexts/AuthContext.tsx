import React, { createContext, useContext, useEffect, useState } from 'react';
import { User as FirebaseUser, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { User, SignUpData, LoginData } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (data: SignUpData) => Promise<void>;
  login: (data: LoginData) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          if (userDoc.exists()) {
            setUser(userDoc.data() as User);
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signUp = async (data: SignUpData) => {
    try {
      const { user: firebaseUser } = await createUserWithEmailAndPassword(auth, data.email, data.password);
      
      await setDoc(doc(db, 'usernames', data.username), { 
        email: data.email,
        uid: firebaseUser.uid 
      });
      
      const userData = {
        uid: firebaseUser.uid,
        email: data.email,
        username: data.username,
        role: 'user',
        createdAt: new Date()
      };
      
      await setDoc(doc(db, 'users', firebaseUser.uid), userData);
      setUser(userData as User);
    } catch (error) {
      throw error;
    }
  };

  const login = async (data: LoginData) => {
    try {
      const usernameDoc = await getDoc(doc(db, 'usernames', data.username));
      
      if (!usernameDoc.exists()) {
        throw new Error('Username not found');
      }
      
      const email = usernameDoc.data().email;
      await signInWithEmailAndPassword(auth, email, data.password);
      
      const authorizedAdmins = ['Uday talele UT'];
      const isAuthorizedAdmin = authorizedAdmins.includes(data.username) && data.role === 'admin';
      
      const currentUser = auth.currentUser;
      if (currentUser) {
        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        if (userDoc.exists()) {
          const userData = userDoc.data();
          const userWithRole: User = {
            ...userData,
            role: isAuthorizedAdmin ? 'admin' : 'user'
          } as User;
          
          await setDoc(doc(db, 'users', currentUser.uid), userWithRole, { merge: true });
          setUser(userWithRole);
        }
      }
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  const value = {
    user,
    loading,
    signUp,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};