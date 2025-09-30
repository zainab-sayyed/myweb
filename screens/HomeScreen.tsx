import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  FlatList,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const centerImage = require('../assets/home.png');

const categories = [
  { name: 'Rings', image: 'https://via.placeholder.com/150.png?text=Rings' },
  { name: 'Necklaces', image: 'https://via.placeholder.com/150.png?text=Necklaces' },
  { name: 'Bracelets', image: 'https://via.placeholder.com/150.png?text=Bracelets' },
  { name: 'Earrings', image: 'https://via.placeholder.com/150.png?text=Earrings' },
];

const recommendations = [
  { id: '1', name: 'Gold Ring', price: '$199', image: 'https://via.placeholder.com/150.png?text=Gold+Ring', description: 'Elegant gold ring' },
  { id: '2', name: 'Diamond Pendant', price: '$399', image: 'https://via.placeholder.com/150.png?text=Pendant', description: 'Shiny diamond pendant' },
  { id: '3', name: 'Silver Bracelet', price: '$149', image: 'https://via.placeholder.com/150.png?text=Bracelet', description: 'Stylish silver bracelet' },
  { id: '4', name: 'Stud Earrings', price: '$99', image: 'https://via.placeholder.com/150.png?text=Earrings', description: 'Classic stud earrings' },
];

export default function HomeScreen({ navigation }: Props) {
  const { width } = useWindowDimensions(); // dynamic screen width

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>Serenique</Text>
        <View style={styles.searchContainer}>
          <TextInput placeholder="Search jewellery..." style={styles.searchInput} />
        </View>
        <View style={styles.authButtons}>
          <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.authButton}>
            <Text style={styles.authButtonText}>Login</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Signup')}
            style={[styles.authButton, styles.signupButton]}>
            <Text style={[styles.authButtonText, { color: '#fff' }]}>Signup</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hero Banner */}
      <Image
        source={centerImage}
        style={{
          width: width,
          height: width * 0.6, // responsive height
          alignSelf: 'center',
        }}
        resizeMode="cover"
      />

      {/* Categories */}
      <Text style={styles.sectionTitle}>Categories</Text>
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.categoryCard}
            onPress={() => navigation.navigate('Category', { categoryName: item.name })}
          >
            <Image source={{ uri: item.image }} style={styles.categoryImage} />
            <Text style={styles.categoryName}>{item.name}</Text>
          </TouchableOpacity>
        )}
        keyExtractor={(item) => item.name}
      />

      {/* Recommendations */}
      <Text style={styles.sectionTitle}>Recommended for you</Text>
      <View style={styles.recommendationGrid}>
        {recommendations.map((item) => (
          <TouchableOpacity key={item.id} style={[styles.recommendationCard, { width: width / 2.2 }]}>
            <Image source={{ uri: item.image }} style={styles.recommendationImage} />
            <Text style={styles.recommendationName}>{item.name}</Text>
            <Text style={styles.recommendationPrice}>{item.price}</Text>
            <Text style={styles.recommendationDesc}>{item.description}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerHeading}>About Us</Text>
        <Text style={styles.footerText}>
          We are a premium jewelry store offering handcrafted rings, necklaces and more.
        </Text>
        <Text style={styles.footerHeading}>Contact</Text>
        <Text style={styles.footerText}>Email: support@johary.com</Text>
        <Text style={styles.footerText}>Phone: +1 234 567 890</Text>
        <Text style={styles.footerText}>Address: 123 Jewelry Lane, Gold City</Text>
        <Text style={{ fontSize: 12, color: '#aaa', marginTop: 10 }}>© 2025 JOHARY</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingTop: 50,
    paddingBottom: 10,
    backgroundColor: '#fff',
  },
  logo: { fontSize: 24, fontWeight: 'bold', color: '#b48a78', flex: 0.8 },

  searchContainer: { flex: 2, marginHorizontal: 5 },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 35,
  },

  authButtons: { flexDirection: 'row', flex: 1, justifyContent: 'flex-end' },
  authButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#b48a78',
    marginLeft: 5,
  },
  signupButton: { backgroundColor: '#b48a78' },
  authButtonText: { color: '#b48a78', fontSize: 14 },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 15,
    marginTop: 15,
    marginBottom: 10,
  },

  categoryCard: { marginHorizontal: 10, alignItems: 'center' },
  categoryImage: { width: 100, height: 100, borderRadius: 8 },
  categoryName: { marginTop: 5, fontSize: 14 },

  recommendationGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  recommendationCard: {
    backgroundColor: '#fff',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  recommendationImage: { width: 100, height: 100, marginBottom: 8 },
  recommendationName: { fontSize: 14, textAlign: 'center', marginBottom: 3 },
  recommendationPrice: { fontSize: 16, fontWeight: 'bold', color: '#b48a78', marginBottom: 3 },
  recommendationDesc: { fontSize: 12, textAlign: 'center', color: '#555' },

  footer: {
    marginTop: 20,
    backgroundColor: '#f9f5f3',
    padding: 20,
    alignItems: 'center',
  },
  footerHeading: { fontSize: 18, fontWeight: 'bold', marginVertical: 5, color: '#b48a78' },
  footerText: { fontSize: 14, textAlign: 'center', marginVertical: 2, color: '#444' },
});
