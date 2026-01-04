// src/screens/ProductDetails.js
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import colors from "../src/styles/colors";


export default function ProductDetails({ route }) {
  const { item } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.image}>{item.image}</Text>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{item.price}</Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: colors.background,
    alignItems: "center",
  },
  image: {
    fontSize: 80,
    marginBottom: 20,
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
  },
  price: {
    fontSize: 20,
    color: colors.secondary,
    marginVertical: 10,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 30,
    width: "80%",
    marginTop: 30,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
  },
});
