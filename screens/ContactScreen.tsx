import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function ContactScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      {/* Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#b48a78" />
        </TouchableOpacity>
      </View>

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
  header: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 1,
  },
  backButton: {
    padding: 10,
  },
});
