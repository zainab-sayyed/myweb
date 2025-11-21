import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import { useCart } from "../context/CartContext";

export default function CartScreen() {
  const { cart } = useCart();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>

      {cart.length === 0 ? (
        <Text style={styles.empty}>Your Cart is empty!</Text>
      ) : (
        cart.map((item) => (
          <View key={item.id} style={styles.cartItem}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  empty: { fontSize: 18, color: "#777", marginTop: 50, textAlign: "center" },

  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2,
  },
  image: { width: 80, height: 80, marginRight: 15, borderRadius: 10 },
  name: { fontSize: 16, fontWeight: "600" },
  price: { fontSize: 16, color: "#b48a78" },
});
