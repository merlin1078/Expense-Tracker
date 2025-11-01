// App.tsx

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';

// Import the Context Providers
import { AuthProvider } from './src/context/AuthContext';
import { ExpenseProvider } from './src/context/ExpenseContext';

// Import the Navigator component we will create next
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    // Wrap the entire application with the necessary providers first.
    // The ExpenseProvider is nested inside the AuthProvider.
    <AuthProvider>
      <ExpenseProvider>
        {/* NavigationContainer must wrap the primary navigator. */}
        <NavigationContainer>
          <AppNavigator />
          <StatusBar style="auto" />
        </NavigationContainer>
      </ExpenseProvider>
    </AuthProvider>
  );
}