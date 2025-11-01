// src/screens/DashboardScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Button } from 'react-native';
import { useExpenses } from '../context/ExpenseContext'; // Import the expense data

const DashboardScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { transactions } = useExpenses();

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.transactionItem}
      onPress={() => navigation.navigate('Detail', { transactionId: item.id })}
    >
      <Text style={styles.description}>{item.description}</Text>
      <Text style={[styles.amount, { color: item.type === 'Debit' ? 'red' : 'green' }]}>
        {item.type === 'Debit' ? '-' : '+'}${item.amount.toFixed(2)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Recent Transactions</Text>
      <FlatList
        data={transactions}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={<Text style={{ textAlign: 'center' }}>No transactions recorded.</Text>}
      />
      
      <View style={styles.addButtonContainer}>
        <Button 
          title="Add New Transaction" 
          onPress={() => navigation.navigate('AddExpense')} 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f4f4f4' },
  header: { fontSize: 22, fontWeight: 'bold', marginVertical: 10 },
  transactionItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    padding: 15, 
    marginVertical: 4, 
    backgroundColor: '#fff', 
    borderRadius: 8, 
    elevation: 1 
  },
  description: { fontSize: 16 },
  amount: { fontSize: 16, fontWeight: 'bold' },
  addButtonContainer: { 
    padding: 10, 
    borderTopWidth: 1, 
    borderColor: '#ccc' 
  },
});

export default DashboardScreen;