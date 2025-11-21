// screens/WomenCategories.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'WomenCategories'>;

export default function WomenCategories({ navigation }: Props) {
  const categories = [
    'Rings',
    'Necklaces',
    'Bracelets',
    'Earrings',
    'Bangles',
    'Chains',
  ];

  // Dummy refresh handler (you can add logic later)
  const handleRefresh = () => {
    Alert.alert('Refreshed!', 'Categories have been refreshed.');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* ✅ Header with Home & Screen Icons */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.navigate('BottomTabs')} style={styles.iconButton}>
          <Icon name="home" size={26} color="#3a2e2e" />
        </TouchableOpacity>

        <Text style={styles.title}>Women’s Categories</Text>

        <TouchableOpacity onPress={() => navigation.navigate('Category', { categoryName: 'Rings' })} style={styles.iconButton}>
          <Icon name="screen-share" size={26} color="#3a2e2e" />
        </TouchableOpacity>
      </View>

      {/* ✅ Categories List */}
      <View style={styles.categoriesContainer}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={styles.categoryButton}
            onPress={() => navigation.navigate('Category', { categoryName: cat })}
          >
            <Text style={styles.categoryText}>{cat}</Text>
          </TouchableOpacity>
        ))}
    </View>
  </ScrollView>
);
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  iconButton: {
    padding: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#3a2e2e',
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryButton: {
    backgroundColor: '#f6f6f6',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  categoryText: {
    color: '#3a2e2e',
    fontWeight: '500',
  },
});
