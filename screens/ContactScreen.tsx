import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Contact Us</Text>
      <Text style={styles.text}>Email: support@johary.com</Text>
      <Text style={styles.text}>Phone: +1 234 567 890</Text>
      <Text style={styles.text}>Address: 123 Jewelry Lane, Gold City</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50, alignItems: 'center' },
  heading: { fontSize: 24, fontWeight: 'bold', marginVertical: 15 },
  text: { fontSize: 16, textAlign: 'center', marginBottom: 5 },
});
