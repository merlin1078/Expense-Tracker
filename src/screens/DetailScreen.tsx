// src/screens/DetailScreen.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useExpenses } from '../context/ExpenseContext';

const DetailScreen: React.FC<{ route: any }> = ({ route }) => {
  const { transactionId } = route.params;
  const { transactions } = useExpenses();

  // Find the selected transaction
  const transaction = transactions.find(t => t.id === transactionId);

  if (!transaction) {
    return <View style={styles.container}><Text>Transaction not found.</Text></View>;
  }

  // Helper function for display rows
  const DetailRow = ({ label, value }: { label: string, value: string | number }) => (
    <View style={styles.row}>
      <Text style={styles.label}>{label}:</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <DetailRow label="Date" value={transaction.date} />
      <DetailRow label="Description" value={transaction.description} />
      <DetailRow label="Location" value={transaction.location} />
      <DetailRow 
        label="Amount" 
        value={`$${transaction.amount.toFixed(2)}`} 
      />
      <DetailRow label="Type" value={transaction.type} />
      <DetailRow label="Category" value={transaction.category} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
  },
  label: { fontSize: 16, fontWeight: 'bold', color: '#555' },
  value: { fontSize: 16, color: '#333' },
});

export default DetailScreen;