import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');
    
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
      setToken(savedToken);
    }
    setLoading(false);
  }, []);

  const register = (userData) => {
    const user = {
      id: Date.now(),
      ...userData,
      createdAt: new Date().toISOString()
    };
    
    const token = 'token_' + Date.now();
    
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    
    setUser(user);
    setToken(token);
    
    return { success: true, user, token };
  };

  const login = (email, password) => {
    const savedUser = localStorage.getItem('user');
    
    if (!savedUser) {
      return { success: false, message: 'User not found. Please register first.' };
    }

    const user = JSON.parse(savedUser);
    
    if (user.email !== email || user.password !== password) {
      return { success: false, message: 'Invalid email or password' };
    }

    const token = 'token_' + Date.now();
    localStorage.setItem('token', token);
    setToken(token);
    
    return { success: true, user, token };
  };

  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setToken(null);
  };

  const getProfile = () => {
    return user;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        register,
        login,
        logout,
        getProfile,
        isAuthenticated: !!token
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
