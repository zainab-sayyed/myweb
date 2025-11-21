import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';

import { Product } from '../data/products'; 
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../database/firebaseConfig';

export default function CategoryScreen({ route, navigation }: any) {
  const { categoryName } = route.params;

  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, 'products'), where('category', '==', categoryName));
        const querySnapshot = await getDocs(q);

        const fetchedProducts: Product[] = [];
        querySnapshot.forEach((doc) => {
          fetchedProducts.push(doc.data() as Product);
        });

        setFilteredProducts(fetchedProducts);
      } catch (err) {
        console.log('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryName]);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{categoryName}</Text>

      {filteredProducts.length === 0 ? (
        <Text style={styles.noItems}>No {categoryName} found.</Text>
      ) : (
        <FlatList
          data={filteredProducts}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            >
              <Image source={{ uri: item.image }} style={styles.image} />
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, backgroundColor: '#fff' },
  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginLeft: 20,
    marginBottom: 15,
    color: '#b48a78',
  },
  listContainer: { paddingHorizontal: 10, paddingBottom: 20 },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 8,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
    elevation: 2,
  },
  image: { width: 140, height: 140, borderRadius: 10, marginBottom: 10 },
  name: { fontSize: 14, textAlign: 'center', color: '#333' },
  price: { fontSize: 16, fontWeight: 'bold', color: '#b48a78' },
  noItems: { textAlign: 'center', marginTop: 30, color: '#999', fontSize: 16 },
});
