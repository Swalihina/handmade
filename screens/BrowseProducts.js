// src/screens/BrowseProducts.js
// import { View, Text, FlatList, StyleSheet } from "react-native";
import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

import ProductCard from "../src/components/ProductCard";
import colors from "../src/styles/colors";

const PRODUCTS = [
  { id: "1", name: "Handmade Bag", price: "$25", image: "👜" },
  { id: "2", name: "Wooden Art", price: "$40", image: "🪵" },
  { id: "3", name: "Bracelet", price: "$15", image: "📿" },
];

export default function BrowseProducts({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Explore Products</Text>

      <FlatList
        data={PRODUCTS}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() => navigation.navigate("ProductDetails", { item })}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
});
