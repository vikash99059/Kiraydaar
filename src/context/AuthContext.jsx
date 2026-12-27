import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const TOKEN_KEY = 'kiryedar_owner_token';
const PROFILE_KEY = 'kiryedar_owner_profile';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [owner, setOwner] = useState(() => {
    try {
      const saved = localStorage.getItem(PROFILE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const saveSession = (newToken, newOwner) => {
    localStorage.setItem(TOKEN_KEY, newToken);
    localStorage.setItem(PROFILE_KEY, JSON.stringify(newOwner));
    setToken(newToken);
    setOwner(newOwner);
  };

  const updateOwnerProfileState = (updatedOwner) => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(updatedOwner));
    setOwner(updatedOwner);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(PROFILE_KEY);
    setToken(null);
    setOwner(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        owner,
        isAuthenticated: Boolean(token && owner),
        saveSession,
        updateOwnerProfileState,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
