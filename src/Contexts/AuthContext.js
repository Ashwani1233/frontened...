import { createContext, useState } from 'react';

export const AuthContext = createContext();

const isValidToken = (token) => {
  return (
    typeof token === 'string' &&
    token.trim() !== '' &&
    token !== 'null' &&
    token !== 'undefined'
  );
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (!storedUser || storedUser === 'undefined') return null;
      return JSON.parse(storedUser);
    } catch (error) {
      console.error('Invalid user JSON in localStorage', error);
      return null;
    }
  });

  const login = (userData, token) => {
    if (!userData || !isValidToken(token)) {
      console.error('Invalid user data or token provided to login:', userData, token);
      return;
    }

    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};


export const getToken = () => {
  const token = localStorage.getItem('token');
  if (!isValidToken(token)) {
    console.warn('Invalid or missing token detected:', token);
    return null;
  }
  return token;
};
