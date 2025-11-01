import React, { createContext, useState, useContext, ReactNode } from 'react';

// --- 1. Define Types ---

interface AuthContextType {
  isAuthenticated: boolean;
  signIn: () => void;
  signOut: () => void;
}

// --- 2. Create Context ---

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// --- 3. Provider Component ---

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Start with isAuthenticated = false to show the SignInScreen first
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const signIn = () => {
    // In a real app, you'd handle token storage here
    setIsAuthenticated(true);
  };

  const signOut = () => {
    // Clear any stored tokens/data
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

// --- 4. Custom Hook ---

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};