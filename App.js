import { StatusBar } from 'expo-status-bar';
import { StyleSheet, ScrollView, View } from 'react-native';

import StudentName from './components/StudentName';
import StudentId from './components/StudentId';
import StudentCareer from './components/StudentCareer';
import StudentHobbies from './components/StudentHobbies';
import LastBook from './components/LastBook';
import LastTrip from './components/LastTrip';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <StudentName />
        <StudentId />
        <StudentCareer />
        <StudentHobbies />
        <LastBook />
        <LastTrip />
        <View style={styles.footer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  scrollView: {
    flex: 1,
  },
  footer: {
    height: 20,
  },
});
