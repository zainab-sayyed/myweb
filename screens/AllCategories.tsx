import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function AllCategories({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Categories</Text>

      {/* Women Category */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("WomenCategories")}
      >
        <Text style={styles.text}>Women Categories</Text>
      </TouchableOpacity>

      {/* Men Category */}
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("MenCategories")}
      >
        <Text style={styles.text}>Men Categories</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#b48a78",
    marginBottom: 20,
  },
  card: {
    padding: 20,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: "#faf5f3",
  },
  text: {
    fontSize: 18,
    color: "#333",
    fontWeight: "600",
  },
});
