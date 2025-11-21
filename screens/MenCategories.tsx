import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'MenCategories'>;

export default function MenCategories({ navigation }: any) {
  const categories = ['Rings', 'Bracelets', 'Chains'];

  return (
     <ScrollView contentContainerStyle={styles.container}>
          {/* ✅ Header with Home & Screen Icons */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.navigate('BottomTabs')} style={styles.iconButton}>
              <Icon name="home" size={26} color="#3a2e2e" />
            </TouchableOpacity>
            
        <Text style={styles.title}>Men’s Categories</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Category', { categoryName: 'Rings' })} style={styles.iconButton}>
          <Icon name="screen-share" size={26} color="#3a2e2e" />
        </TouchableOpacity>
      </View>

      <View style={styles.categoriesContainer}>
        {categories.map((cat, index) => (
          <TouchableOpacity
            key={index}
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
    flexGrow: 1,
    backgroundColor: '#fff',
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  iconButton: {
    padding: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3a2e2e',
    marginBottom: 25,
    textAlign: 'center',
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  categoryButton: {
    backgroundColor: '#f9f5f3',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#ddd',
    margin: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  categoryText: {
    color: '#3a2e2e',
    fontWeight: '600',
    fontSize: 15,
  },
});
