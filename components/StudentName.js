import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StudentName = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nombre Completo</Text>
      <Text style={styles.name}>Jozef David Hernández Campos</Text>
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
    marginBottom: 5,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default StudentName;
