import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import Icon from 'react-native-vector-icons/MaterialIcons';

type Props = NativeStackScreenProps<RootStackParamList, 'About'>;

export default function AboutScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      {/* Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#b48a78" />
        </TouchableOpacity>
      </View>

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
