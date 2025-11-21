// data/AddProducts.tsx
import React, { useEffect } from "react";
import { View, Text } from "react-native";
import { db } from "../database/firebaseConfig";   // ✅ use existing firebase
import { setDoc, doc } from "firebase/firestore";

// ⭐ ALL PRODUCTS (your complete list)
const products = [
  { id: "1", name: "Gold Ring", category: "Rings", price: "$200",
    image: "https://i.pinimg.com/1200x/52/a9/87/52a9879756076c6f13fce9cca3a3c84c.jpg",
    description: "Elegant handcrafted gold ring with shiny polish." },

  { id: "11", name: "Diamond Ring", category: "Rings", price: "$400",
    image: "https://i.pinimg.com/736x/27/26/64/272664fd0d55fea3d5c7acf9bea5f146.jpg",
    description: "Luxury diamond ring, perfect for engagements and special occasions." },



  { id: "12", name: "Pearl Necklace", category: "Necklaces", price: "$150",
    image: "https://i.pinimg.com/736x/31/4f/4b/314f4be09d1c81355bc250b30ee8bf0c.jpg",
    description: "Classic pearl necklace suitable for formal events." },

  { id: "13", name: "Gold Chain Necklace", category: "Necklaces", price: "$180",
    image: "https://i.pinimg.com/1200x/e2/e8/38/e2e838737edac3f04cf3eafa2e3ee010.jpg",
    description: "Shiny gold chain necklace with a minimalist design." },


  { id: "14", name: "Silver Bracelet", category: "Bracelets", price: "$120",
    image: "https://i.pinimg.com/1200x/1d/1c/31/1d1c31554c3306df16c91796e74e4c5c.jpg",
    description: "Elegant silver bracelet with fine detailing." },

  { id: "15", name: "Charm Bracelet", category: "Bracelets", price: "$90",
    image: "https://i.pinimg.com/736x/ec/87/f8/ec87f8846301ce887fa2ba7ebf1c0f60.jpg",
    description: "Cute charm bracelet with multiple dangling charms." },



  { id: "16", name: "Diamond Stud Earrings", category: "Earrings", price: "$220",
    image: "https://i.pinimg.com/1200x/a3/bc/73/a3bc73774cf4842f6ecc2a8d8fcf4267.jpg",
    description: "Classic diamond studs, perfect for daily wear." },

  { id: "17", name: "Hoop Earrings", category: "Earrings", price: "$80",
    image: "https://i.pinimg.com/736x/34/dc/e9/34dce9730e0de6e46ee1dde4c9a87a23.jpg",
    description: "Stylish hoop earrings for a trendy look." },



  { id: "18", name: "Gold Chain", category: "Chains", price: "$170",
    image: "https://i.pinimg.com/736x/26/65/a6/2665a65a7c9700bfd5b7ef613ff565f3.jpg",
    description: "Thick gold chain, perfect for statement looks." },

  { id: "14", name: "Silver Chain", category: "Chains", price: "$140",
    image: "https://i.pinimg.com/1200x/ef/d0/a7/efd0a71058cee575cb27343cc72a1139.jpg",
    description: "Minimalist silver chain for daily wear." },


  { id: "3", name: "Golden Bangles Set", category: "Bangles", price: "$250",
    image: "https://i.pinimg.com/736x/ef/54/39/ef5439d46a23a948b3762df73fcdaf50.jpg",
    description: "Set of 5 golden bangles, ideal for festive occasions." },

  { id: "4", name: "Silver Bangles Set", category: "Bangles", price: "$180",
    image: "https://i.pinimg.com/736x/40/48/6a/40486addcc76779124ede4c2e707f681.jpg",
    description: "Elegant silver bangles, perfect for casual and formal wear." },

];

export default function AddProducts() {
  useEffect(() => {
    const upload = async () => {
      console.log("Uploading products...");

      for (const product of products) {
        try {
          await setDoc(doc(db, "products", product.id), product);
          console.log("Uploaded:", product.name);
        } catch (error) {
          console.log("Upload error:", error);
        }
      }

      console.log("All products uploaded!");
    };

    upload();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20 }}>Uploading Products...</Text>
    </View>
  );
}
