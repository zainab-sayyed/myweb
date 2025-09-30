import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Image source={{ uri: 'https://via.placeholder.com/400x150.png?text=About+Banner' }} style={styles.banner} />
      <Text style={styles.heading}>About Us</Text>
      <Text style={styles.text}>
        We are a premium jewelry store offering handcrafted rings, necklaces, and more.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 50, alignItems: 'center' },
  banner: { width: '100%', height: 150 },
  heading: { fontSize: 24, fontWeight: 'bold', marginVertical: 15 },
  text: { fontSize: 16, textAlign: 'center', paddingHorizontal: 20 },
});
