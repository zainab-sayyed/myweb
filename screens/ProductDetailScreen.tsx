import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, ActivityIndicator } from "react-native";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../database/firebaseConfig";

export default function ProductDetailScreen({ route }: any) {

  const { productId } = route.params;   // ✅ Correct parameter
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      const ref = doc(db, "products", productId);
      const snap = await getDoc(ref);

      if (snap.exists()) setProduct(snap.data());
      setLoading(false);
    };
    loadProduct();
  }, [productId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#b48a78" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text>Product not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>{product.price}</Text>
      <Text style={styles.desc}>{product.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  image: { width: "100%", height: 300, borderRadius: 10 },
  title: { fontSize: 22, fontWeight: "bold", marginTop: 20 },
  price: { fontSize: 18, fontWeight: "bold", color: "#b48a78", marginTop: 10 },
  desc: { marginTop: 10, fontSize: 15, color: "#555" },
});
