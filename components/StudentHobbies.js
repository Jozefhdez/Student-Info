import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const StudentHobbies = () => {
  const hobbies = [
    'Videojuegos',
    'Programación',
    'Fotografía'
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Mis Hobbies</Text>
      {hobbies.map((hobby, index) => (
        <Text key={index} style={styles.hobby}>
          {hobby}
        </Text>
      ))}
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
  hobby: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    paddingLeft: 10,
  },
});

export default StudentHobbies;
