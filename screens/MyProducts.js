import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import colors from "../src/styles/colors";

const PRODUCTS = [
  { id: "1", name: "Handmade Bag", price: "$25" },
  { id: "2", name: "Wooden Art", price: "$40" }
];

export default function MyProducts() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Products</Text>

      <FlatList
        data={PRODUCTS}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7FB",
    padding: 20
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15
  },
  card: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 15,
    borderRadius: 18,
    marginBottom: 15,
    elevation: 4
  },
  name: {
    fontWeight: "600"
  },
  price: {
    marginTop: 5,
    color: colors.primary,
    fontWeight: "bold"
  }
});
