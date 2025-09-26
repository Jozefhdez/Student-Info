import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const LastBook = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Último Libro Leído</Text>
      <Text style={styles.bookTitle}>Clean Code: A Handbook of Agile Software Craftsmanship</Text>
      <Text style={styles.author}>Robert C. Martin</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 10,
  },
  bookTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  author: {
    fontSize: 16,
    color: '#4285F4',
    fontStyle: 'italic',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 10,
  },
  rating: {
    fontSize: 16,
    color: '#FFA500',
    fontWeight: '500',
  },
});

export default LastBook;
