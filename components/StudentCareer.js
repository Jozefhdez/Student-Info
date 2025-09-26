import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StudentCareer = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Carrera</Text>
      <Text style={styles.career}>Ingeniería en Tecnologías Computacionales</Text>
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
  career: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  semester: {
    fontSize: 16,
    color: '#4285F4',
    fontWeight: '500',
  },
});

export default StudentCareer;
