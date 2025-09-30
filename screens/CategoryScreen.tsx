import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Category'>;

const sampleProducts = [
  { id: '1', name: 'Gold Ring', price: '$200', image: 'https://via.placeholder.com/150.png?text=Ring1' },
  { id: '2', name: 'Diamond Ring', price: '$400', image: 'https://via.placeholder.com/150.png?text=Ring2' },
];

export default function CategoryScreen({ route }: Props) {
  const { categoryName } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{categoryName}</Text>
      <FlatList
        data={sampleProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, backgroundColor: '#fff' },
  heading: { fontSize: 24, fontWeight: 'bold', marginLeft: 15, marginBottom: 10 },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 8,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
    padding: 10,
    alignItems: 'center',
  },
  image: { width: 100, height: 100, marginBottom: 10 },
  name: { fontSize: 14, textAlign: 'center', marginBottom: 5 },
  price: { fontSize: 16, fontWeight: 'bold', color: '#b48a78' },
});
