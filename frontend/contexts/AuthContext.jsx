// AuthContext.js
import React, { createContext, useState, useContext } from 'react';
import * as SecureStore from 'expo-secure-store';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  // store token & user on login
  const login = async (userToken, userData) => {
    try {
      await SecureStore.setItemAsync('userToken', userToken);
      setToken(userToken);
      setUser(userData);
    } catch (error) {
      console.error('Error storing token or user:', error);
    }
  };

  // remove token & user on logout
  const logout = async () => {
    try {
      await SecureStore.deleteItemAsync('userToken');
      setToken(null);
      setUser(null);
    } catch (error) {
      console.error('Error removing token:', error);
    }
  };

  // ❶ Add a function to update user from anywhere in the app
  const updateUser = (newUserData) => {
    setUser((prevUser) => {
      // Optionally merge the new data with existing
      // or fully replace the user object
      return { ...prevUser, ...newUserData };
    });
  };

  return (
    <AuthContext.Provider value={{ token, user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
