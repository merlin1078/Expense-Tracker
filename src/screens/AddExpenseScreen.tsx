// src/screens/AddExpenseScreen.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Button, Alert, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker'; 
import DateTimePicker from '@react-native-community/datetimepicker';

import { useExpenses, TransactionType, CategoryType } from '../context/ExpenseContext';

const TRANSACTION_TYPES: TransactionType[] = ['Debit', 'Credit', 'Refund'];
const CATEGORIES: CategoryType[] = ['Shopping', 'Travel', 'Utility', 'Food', 'Other'];

// --- FIX: Define the interface for the form state ---
interface FormData {
  date: string;
  amount: string; // Keep as string for TextInput compatibility
  description: string;
  location: string;
  type: TransactionType;
  category: CategoryType;
}

// Define initial state using the new interface
const initialState: FormData = { // <-- Explicitly set type here
  date: new Date().toISOString().split('T')[0], // Default to today's date (YYYY-MM-DD)
  amount: '',
  description: '',
  location: '',
  type: TRANSACTION_TYPES[0], // Debit
  category: CATEGORIES[0],   // Shopping
};

const AddExpenseScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { addTransaction } = useExpenses();
  // --- FIX: Explicitly type the formData state ---
  const [formData, setFormData] = useState<FormData>(initialState); 
  const [errors, setErrors] = useState<{ [key: string]: string | undefined }>({}); // Typed errors
  const [showDatePicker, setShowDatePicker] = useState(false);

  // --- Input Change Handlers ---
  // Ensure 'name' is keyed on FormData
  const handleChange = (name: keyof FormData, value: string) => {
    setFormData({ ...formData, [name]: value });
    // Clear error for the field when user starts typing
    setErrors(prev => ({ ...prev, [name]: undefined }));
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios'); // Keep picker open on Android until confirmed
    if (selectedDate) {
      setFormData({ ...formData, date: selectedDate.toISOString().split('T')[0] });
    }
  };

  // --- Validation Function ---
  const validate = () => {
    const newErrors: { [key: string]: string | undefined } = {}; // Typed newErrors
    const { amount, description, date } = formData;
    const amountNum = parseFloat(amount);

    if (!date) newErrors.date = 'Date is required.';
    if (!description.trim()) newErrors.description = 'Description is required.';
    
    // Amount Validation
    if (!amount.trim()) {
      newErrors.amount = 'Amount is required.';
    } else if (isNaN(amountNum) || amountNum <= 0) {
      newErrors.amount = 'Amount must be a positive number.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Returns true if no errors
  };

  // --- Submission Handler ---
  const handleAddTransaction = () => {
    if (validate()) {
      // Validation passed, format data for context
      const newTransaction = {
        date: formData.date,
        description: formData.description,
        location: formData.location,
        type: formData.type,
        category: formData.category,
        amount: parseFloat(formData.amount), // Convert amount back to number
      };

      addTransaction(newTransaction);
      
      Alert.alert("Success", "Transaction added successfully!", [
        { text: "OK", onPress: () => navigation.goBack() }
      ]);
      
      // Optionally reset form: setFormData(initialState);
    } else {
      Alert.alert("Error", "Please correct the highlighted fields.");
    }
  };

  // Helper to display error messages
  const ErrorMessage = ({ error }: { error: string | undefined }) => 
    error ? <Text style={styles.errorText}>{error}</Text> : null;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Date</Text>
      <View style={styles.datePickerContainer}>
        <TextInput
          style={styles.input}
          value={formData.date}
          editable={false} // Prevent manual text input
        />
        <Button onPress={() => setShowDatePicker(true)} title="Select Date" />
      </View>
      <ErrorMessage error={errors.date} />

      {showDatePicker && (
        <DateTimePicker
          testID="dateTimePicker"
          // --- FIX: Ensure new Date() is created correctly ---
          value={new Date(formData.date)} 
          mode="date"
          display="default"
          onChange={onDateChange}
        />
      )}

      <Text style={styles.label}>Amount ($)</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., 55.50"
        value={formData.amount}
        onChangeText={(text) => handleChange('amount', text)}
        keyboardType="numeric"
      />
      <ErrorMessage error={errors.amount} />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., Dinner with friends"
        value={formData.description}
        onChangeText={(text) => handleChange('description', text)}
      />
      <ErrorMessage error={errors.description} />

      <Text style={styles.label}>Location</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., Local Cafe"
        value={formData.location}
        onChangeText={(text) => handleChange('location', text)}
      />

      <Text style={styles.label}>Transaction Type</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={formData.type}
          onValueChange={(itemValue: TransactionType) => handleChange('type', itemValue)}
        >
          {TRANSACTION_TYPES.map(type => (
            <Picker.Item key={type} label={type} value={type} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Category</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={formData.category}
          onValueChange={(itemValue: CategoryType) => handleChange('category', itemValue)}
        >
          {CATEGORIES.map(category => (
            <Picker.Item key={category} label={category} value={category} />
          ))}
        </Picker>
      </View>

      <View style={styles.buttonWrapper}>
        <Button title="Add Transaction" onPress={handleAddTransaction} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f9f9f9' },
  label: { fontSize: 16, fontWeight: '600', color: '#333', marginTop: 15, marginBottom: 5 },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: Platform.OS === 'ios' ? 12 : 8, // Better padding for iOS
    borderRadius: 6, 
    backgroundColor: '#fff',
    fontSize: 16,
  },
  datePickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginBottom: 5,
    marginTop: -5,
  },
  buttonWrapper: {
    marginTop: 20,
    marginBottom: 50,
  }
});

export default AddExpenseScreen;