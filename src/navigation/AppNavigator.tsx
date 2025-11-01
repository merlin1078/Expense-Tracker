// src/navigation/AppNavigator.tsx

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';

// Import Screens
import SignInScreen from '../screens/SignInScreen';
import DashboardScreen from '../screens/DashboardScreen';
import AddExpenseScreen from '../screens/AddExpenseScreen';
import DetailScreen from '../screens/DetailScreen';
import { TouchableOpacity, Text } from 'react-native'; // For the Logout button

// --- 1. Create Stack Navigators ---
const Stack = createNativeStackNavigator();

// --- 2. Auth Stack (Only SignIn) ---
const AuthStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="SignIn" component={SignInScreen} options={{ title: 'Sign In', headerShown: false }} />
  </Stack.Navigator>
);

// --- 3. App Stack (Main App Screens) ---
const AppStack = ({ navigation }: any) => {
  const { signOut } = useAuth(); // Access the signOut function

  return (
    <Stack.Navigator initialRouteName="Dashboard">
      <Stack.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: 'Expense Tracker',
          headerRight: () => (
            // Logout Button implementation
            <TouchableOpacity onPress={signOut} style={{ padding: 5 }}>
              <Text style={{ color: 'red', fontSize: 16 }}>Logout</Text>
            </TouchableOpacity>
          ),
        }}
      />
      <Stack.Screen name="AddExpense" component={AddExpenseScreen} options={{ title: 'Add New Transaction' }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Transaction Details' }} />
    </Stack.Navigator>
  );
};

// --- 4. Main App Navigator Component ---
const AppNavigator = () => {
  // Get the authentication state
  const { isAuthenticated } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        // If authenticated, show the main application flow
        <Stack.Screen name="AppFlow" component={AppStack} />
      ) : (
        // If not authenticated, show the sign-in screen
        <Stack.Screen name="AuthFlow" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator; // <--- This fixes the "no default export" error!