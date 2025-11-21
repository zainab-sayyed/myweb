import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
} from 'react-native';

import { Product } from '../data/products';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../database/firebaseConfig';
import Icon from 'react-native-vector-icons/MaterialIcons';

// ⭐ IMPORT CART CONTEXT
import { useCart } from "../context/CartContext";

const categories = ['Rings', 'Necklaces', 'Bracelets', 'Earrings', 'Bangles', 'Chains'];

export default function HomeScreen({ navigation }: any) {
  const { width } = useWindowDimensions();

  // ⭐ GET CART ACTION
  const { addToCart } = useCart();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch Product Data
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'products'));
        const fetched: Product[] = [];

        querySnapshot.forEach((doc) => {
          fetched.push(doc.data() as Product);
        });

        setProducts(fetched);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Responsive grid
  let numColumns = 2;
  if (width > 1200) numColumns = 4;
  else if (width > 800) numColumns = 3;

  const cardWidth = (width - (numColumns + 1) * 20) / numColumns;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.contentWrapper}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.topRow}>
            <Text style={styles.logo}>Veloura</Text>

            <View style={styles.rightSection}>
              <TouchableOpacity
                onPress={() => navigation.navigate('Login')}
                style={styles.authButton}
              >
                <Text style={styles.authButtonText}>Login</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => navigation.navigate('Signup')}
                style={[styles.authButton, styles.signupButton]}
              >
                <Text style={[styles.authButtonText, { color: '#fff' }]}>Signup</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Search */}
          <View style={styles.searchWrapper}>
            <View style={styles.searchContainer}>
              <Icon name="search" size={20} color="#999" style={{ marginRight: 6 }} />
              <TextInput
                placeholder="Search jewellery..."
                placeholderTextColor="#999"
                style={styles.searchInput}
              />
            </View>
          </View>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={styles.categoryChip}
              onPress={() => navigation.navigate('Category', { categoryName: cat })}
            >
              <Text style={styles.categoryText}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Hero Section */}
        <View style={styles.heroRow}>
          <TouchableOpacity
            style={styles.heroCard}
            onPress={() => navigation.navigate('WomenCategories')}
          >
            <Image
              source={{
                uri: 'https://i.pinimg.com/1200x/aa/29/8e/aa298eb2b558c51addc6c7aaabd1eb77.jpg',
              }}
              style={styles.heroImage}
            />
            <View style={styles.heroOverlay}>
              <Text style={styles.heroText}>WOMEN</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.heroCard}
            onPress={() => navigation.navigate('MenCategories')}
          >
            <Image
              source={{
                uri: 'https://i.pinimg.com/736x/1a/3d/bd/1a3dbdbd6420895f77bfef2f968fffb2.jpg',
              }}
              style={styles.heroImage}
            />
            <View style={styles.heroOverlay}>
              <Text style={styles.heroText}>MEN</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Recommended */}
        <Text style={styles.sectionTitle}>Recommended For You</Text>
        <View style={styles.productGrid}>
          {products.length === 0 ? (
            <Text style={{ fontSize: 16, color: '#999' }}>No products added yet.</Text>
          ) : (
            products.map((item) => (
              <View
                key={item.id}
                style={[styles.productCard, { width: cardWidth }]}
              >
                {/* Product Press Area */}
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('ProductDetail', { productId: item.id })
                  }
                >
                  <Image source={{ uri: item.image }} style={styles.productImage} />
                  <View style={styles.productInfo}>
                    <Text style={styles.productName}>{item.name}</Text>
                    <Text style={styles.productPrice}>{item.price}</Text>
                  </View>
                </TouchableOpacity>

                {/* ⭐ ADD TO CART BUTTON */}
                <TouchableOpacity
                  style={styles.cartButton}
                  onPress={() => addToCart(item)}
                >
                  <Text style={styles.cartButtonText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerHeading}>About Us</Text>
          <Text style={styles.footerText}>
            We are a premium jewelry store offering handcrafted rings, necklaces, and more.
          </Text>

          <Text style={styles.footerHeading}>Contact</Text>
          <Text style={styles.footerText}>📧 support@veloura.com</Text>
          <Text style={styles.footerText}>📞 +1 234 567 890</Text>
          <Text style={styles.footerText}>🏠 123 Jewelry Lane, Gold City</Text>

          <Text style={{ fontSize: 12, color: '#aaa', marginTop: 10 }}>
            © 2025 VELOURA
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  contentWrapper: { maxWidth: 1400, alignSelf: 'center', width: '100%' },

  header: {
    width: '100%',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderColor: '#eee',
    gap: 12,
  },

  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },

  rightSection: { flexDirection: 'row', gap: 10 },

  logo: { fontSize: 22, fontWeight: 'bold', color: '#120d0e', fontFamily: 'serif' },

  searchWrapper: { width: '100%', alignItems: 'center' },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 25,
    paddingHorizontal: 14,
    height: 42,
    width: '100%',
    maxWidth: 380,
    elevation: 3,
  },

  searchInput: { flex: 1, fontSize: 14 },

  authButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#b48a78',
  },

  signupButton: { backgroundColor: '#b48a78' },
  authButtonText: { color: '#b48a78', fontSize: 14 },

  categoryList: { paddingHorizontal: 10, paddingVertical: 10 },

  categoryChip: {
    backgroundColor: '#f9f5f3',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 25,
    marginHorizontal: 6,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  categoryText: { fontSize: 14, fontWeight: '600', color: '#444' },

  heroRow: { flexDirection: 'row', gap: 10, marginVertical: 15 },

  heroCard: { flex: 1, height: 400, borderRadius: 10, overflow: 'hidden' },

  heroImage: { width: '100%', height: '100%' },

  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  heroText: { color: '#fff', fontSize: 30, fontWeight: 'bold' },

  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 15, marginTop: 10 },

  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 15,
  },

  productCard: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 12,
    marginBottom: 15,
    marginRight: 15,
    overflow: 'hidden',
    elevation: 2,
    paddingBottom: 10,
  },

  productImage: { width: '100%', height: 180 },
  productInfo: { padding: 12 },

  productName: { fontSize: 15, fontWeight: '600' },
  productPrice: { fontSize: 15, fontWeight: 'bold', color: '#b48a78' },

  // ⭐ NEW CART BUTTON
  cartButton: {
    backgroundColor: '#b48a78',
    paddingVertical: 10,
    marginHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cartButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },

  footer: { marginTop: 20, backgroundColor: '#f9f5f3', padding: 20, alignItems: 'center' },

  footerHeading: { fontSize: 16, fontWeight: 'bold', color: '#b48a78' },

  footerText: { fontSize: 13, textAlign: 'center', color: '#444' },
});
